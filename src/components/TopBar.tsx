import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface TopBarProps {
    step: number;
}

export const TopBar: React.FC<TopBarProps> = ({ step }) => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-serif text-xl font-black italic">R</div>
                <span className="font-serif font-black text-slate-900 tracking-tight text-xl">AI Resume Builder</span>
            </div>

            <div className="hidden md:flex items-center">
                <div className="text-[10px] font-black text-slate-500 bg-surface px-4 py-2 rounded-full border border-slate-100 uppercase tracking-widest">
                    Project 3 — <span className="text-accent underline underline-offset-4 decoration-accent/30">Step {step || '?'} of 8</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/5 text-accent rounded-lg border border-accent/10">
                    <ShieldCheck size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Premium Build Track</span>
                </div>
            </div>
        </header>
    );
};
