import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

export const HomePage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-6 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="relative z-10 text-center space-y-8 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm mb-4">
                    <Sparkles size={16} className="text-accent" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Premium AI-Powered Builder</span>
                </div>

                <h1 className="text-7xl md:text-8xl font-black text-slate-900 tracking-tighter italic font-serif leading-[0.9]">
                    Build a Resume That <br /> <span className="text-accent underline underline-offset-8 decoration-accent/20">Gets Read.</span>
                </h1>

                <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto leading-relaxed">
                    The KodNest Premium Build System optimized for high-impact professional profiles.
                    Stand out with hardened architecture and premium design.
                </p>

                <div className="pt-8">
                    <button
                        onClick={() => navigate('/builder')}
                        className="group flex items-center gap-4 px-10 py-5 bg-slate-900 text-white rounded-[20px] font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-800 transition-all shadow-2xl shadow-slate-300 active:scale-95"
                    >
                        Start Building
                        <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
            </div>

            <div className="absolute bottom-12 text-[10px] font-black text-slate-300 uppercase tracking-[0.5em]">
                KodNest Core // Build System v3.2
            </div>
        </div>
    );
};
