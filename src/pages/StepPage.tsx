import React, { useState, useEffect } from 'react';
import { BuildPanel } from '../components/BuildPanel';
import { BookOpen, Sparkles, Target, Zap, Layout, Globe, Search, Layers, Hammer, Shield, Rocket } from 'lucide-react';

interface StepPageProps {
    step: number;
    title: string;
}

export const StepPage: React.FC<StepPageProps> = ({ step, title }) => {
    const [artifact, setArtifact] = useState('');
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(`rb_step_${step}_artifact`);
        if (saved) {
            setArtifact(saved);
            setIsCompleted(true);
        } else {
            setArtifact('');
            setIsCompleted(false);
        }
    }, [step]);

    const handleArtifactUpload = (data: string) => {
        localStorage.setItem(`rb_step_${step}_artifact`, data);
        setArtifact(data);
        setIsCompleted(true);
        // Force a custom event to update footer progress
        window.dispatchEvent(new Event('storage'));
    };

    const getStepIcon = () => {
        const icons = {
            1: <Target className="text-accent" size={28} />,
            2: <Search className="text-accent" size={28} />,
            3: <Layers className="text-accent" size={28} />,
            4: <Layout className="text-accent" size={28} />,
            5: <Globe className="text-accent" size={28} />,
            6: <Hammer className="text-accent" size={28} />,
            7: <Shield className="text-accent" size={28} />,
            8: <Rocket className="text-accent" size={28} />,
        };
        return icons[step as keyof typeof icons] || <BookOpen className="text-accent" size={28} />;
    };

    return (
        <div className="flex h-full overflow-hidden">
            {/* 70% Workspace */}
            <div className="w-[70%] h-full overflow-y-auto bg-[#f8fafc] border-r border-slate-100">
                <div className="max-w-4xl mx-auto py-16 px-12 space-y-12">
                    {/* Header */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100">
                                {getStepIcon()}
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent bg-accent/5 px-2 py-0.5 rounded">PHASE 0{step}</span>
                                    <div className="h-px w-20 bg-slate-200"></div>
                                </div>
                                <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight italic">
                                    {title}
                                </h1>
                            </div>
                        </div>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white rounded-[32px] border border-slate-100 p-12 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-surface rounded-full -mr-32 -mt-32 blur-3xl transition-all group-hover:bg-accent/5"></div>

                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-accent rounded-lg shadow-lg shadow-accent/20">
                                    <Zap size={14} className="text-white" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Build Objective</span>
                            </div>

                            <div className="space-y-6">
                                <h2 className="text-3xl font-bold text-slate-900 tracking-tight font-serif italic">Hardened Process</h2>
                                <p className="text-slate-500 text-lg leading-relaxed font-medium">
                                    Focusing on <span className="text-accent underline underline-offset-8 decoration-accent/20 italic font-serif font-black">"{title}"</span>.
                                    A premium build requires intentionality at every layer of the stack.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                {[
                                    'Standardize core requirements',
                                    'Map technical dependencies',
                                    'Validate UX flow markers',
                                    'Initialize data structures'
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-600/20 transition-all">
                                        <div className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center text-xs font-black shadow-sm shrink-0 border border-slate-100">{i + 1}</div>
                                        <span className="text-sm font-bold text-slate-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Call to action */}
                    <div className="p-10 bg-slate-900 rounded-[32px] text-white space-y-6 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -mr-48 -mt-48"></div>

                        <div className="flex justify-between items-start relative z-10">
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                                    <Sparkles size={14} className="text-accent" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-accent">Deployment Ready</span>
                                </div>
                                <h3 className="text-2xl font-serif font-black italic tracking-tight uppercase leading-none">Export to Build Panel</h3>
                                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-md">
                                    Ensure all requirements for this phase are mirrored and verified for final shipping.
                                </p>
                            </div>
                            <div className="bg-accent p-4 rounded-2xl shadow-xl shadow-accent/20 group-hover:scale-110 transition-transform">
                                <Hammer className="text-white" size={32} />
                            </div>
                        </div>
                    </div>

                    <div className="text-center py-8">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Designed at KodNest Core — Build System v3.2</p>
                    </div>
                </div>
            </div>

            {/* 30% Build Panel */}
            <BuildPanel
                step={step}
                onArtifactUpload={handleArtifactUpload}
                artifact={artifact}
                isCompleted={isCompleted}
            />
        </div>
    );
};
