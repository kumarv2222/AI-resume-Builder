import React from 'react';
import { Package, ShieldCheck, FileText, Database } from 'lucide-react';

export const ProofPlaceholder: React.FC = () => {
    const artifacts = [
        { id: 'ART-01', label: 'Architecture Model', type: 'JSON Node Map', status: 'System Verified' },
        { id: 'ART-02', label: 'Heuristic Scoring', type: 'Formula Engine', status: 'Pending Review' },
        { id: 'ART-03', label: 'Premium UX Schema', type: 'UI Protocol', status: 'System Verified' },
    ];

    return (
        <div className="min-h-[calc(100vh-64px)] p-12 bg-surface">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-accent rounded-full"></div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight italic font-serif uppercase leading-none underline decoration-accent/10 underline-offset-8">Artifact Hub</h1>
                    </div>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-2xl">
                        Verification of the KodNest Premium Build Track protocols and system architecture.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                    {artifacts.map((art) => (
                        <div key={art.id} className="bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm relative group overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-accent/10 transition-all"></div>

                            <div className="space-y-6 relative z-10">
                                <div className="flex justify-between items-start">
                                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-300">
                                        <Package size={24} />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{art.id}</span>
                                </div>

                                <div className="space-y-1">
                                    <h3 className="text-xl font-black italic font-serif leading-tight">{art.label}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{art.type}</p>
                                </div>

                                <div className="pt-4 border-t border-slate-50 flex items-center gap-2">
                                    <ShieldCheck size={14} className="text-accent" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">{art.status}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* System Metrics */}
                <div className="bg-slate-900 rounded-[32px] p-12 text-white flex items-center justify-between relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -ml-48 -mt-48"></div>

                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5 w-fit">
                            <Database size={12} className="text-accent" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-accent">Internal State</span>
                        </div>
                        <h2 className="text-3xl font-serif font-black italic tracking-tight italic uppercase">Hardened Protocol Verification</h2>
                        <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xl">
                            The system is currently running on the build-track architecture v3.2. All modular components are isolated and undergoing stress-testing.
                        </p>
                    </div>

                    <div className="relative z-10 flex flex-col items-center gap-2">
                        <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center shadow-xl shadow-accent/20 animate-pulse">
                            <FileText size={32} className="text-white" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol 3.2.0</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
