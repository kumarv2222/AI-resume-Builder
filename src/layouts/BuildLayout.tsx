import React, { useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { ArrowRight, FileCheck } from 'lucide-react';

export const BuildLayout: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const stepMatch = location.pathname.match(/\/rb\/(\d+)/);
    const step = stepMatch ? parseInt(stepMatch[1]) : 0;
    const isProofPage = location.pathname.includes('/rb/proof');

    // Get step status from localStorage
    const stepsStatus = useMemo(() => {
        const status = [];
        for (let i = 1; i <= 8; i++) {
            const artifact = localStorage.getItem(`rb_step_${i}_artifact`);
            status.push(!!artifact);
        }
        return status;
    }, [location.pathname]);

    const completedCount = stepsStatus.filter(s => s).length;
    const progress = (completedCount / 8) * 100;

    const routeLabels = [
        '',
        '01-problem',
        '02-market',
        '03-architecture',
        '04-hld',
        '05-lld',
        '06-build',
        '07-test',
        '08-ship'
    ];

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-white">
            <TopBar step={step} />

            <div className="flex flex-1 overflow-hidden relative">
                <main className="flex-1 overflow-y-auto bg-slate-50/30">
                    <Outlet />
                </main>
            </div>

            {/* Premium Proof Footer */}
            <footer className="h-20 bg-white border-t border-slate-200 flex items-center justify-between px-10 shrink-0 z-50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-12">
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-3">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Build Track Progress</span>
                            <span className="text-[10px] font-black text-accent bg-accent/5 px-2 py-0.5 rounded-full">{Math.round(progress)}%</span>
                        </div>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                                <div
                                    key={s}
                                    className={`h-1.5 transition-all duration-500 rounded-full ${s <= step
                                            ? stepsStatus[s - 1] ? 'bg-accent w-8' : 'bg-accent/40 w-8'
                                            : 'bg-slate-100 w-4'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-4 border-l border-slate-100 pl-12">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">
                            Security Protocol <br /> <span className="text-accent">Hardened</span>
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/rb/proof')}
                        className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${isProofPage
                                ? 'bg-accent text-white shadow-xl shadow-accent/10'
                                : 'bg-white border border-slate-200 text-slate-600 hover:border-accent hover:text-accent'
                            }`}
                    >
                        <FileCheck size={16} />
                        View Proof
                    </button>

                    {!isProofPage && step < 8 && (
                        <button
                            onClick={() => navigate(`/rb/${routeLabels[step + 1]}`)}
                            disabled={!stepsStatus[step - 1]}
                            className={`flex items-center gap-3 px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${stepsStatus[step - 1]
                                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 hover:bg-slate-800'
                                    : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
                                }`}
                        >
                            Next Step
                            <ArrowRight size={16} />
                        </button>
                    )}
                </div>
            </footer>
        </div>
    );
};
