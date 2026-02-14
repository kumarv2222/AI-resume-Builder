import React, { useState } from 'react';
import { Copy, ExternalLink, CheckCircle2, AlertCircle, ImagePlus, Check } from 'lucide-react';

interface BuildPanelProps {
    step: number;
    onArtifactUpload: (artifact: string) => void;
    artifact?: string;
    isCompleted?: boolean;
}

export const BuildPanel: React.FC<BuildPanelProps> = ({ onArtifactUpload, artifact, isCompleted }) => {
    const [text, setText] = useState(artifact || '');
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSave = () => {
        if (text.trim()) {
            onArtifactUpload(text);
        }
    };

    return (
        <aside className="w-[30%] h-full bg-white border-l border-slate-200 flex flex-col overflow-hidden">
            <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Workspace Context</h3>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                            <span className="text-[10px] font-black text-accent uppercase tracking-widest leading-none">Live Protocol</span>
                        </div>
                    </div>

                    <div className="relative group">
                        <textarea
                            className="w-full h-72 bg-surface border-2 border-slate-100 rounded-[20px] p-5 text-sm font-medium focus:ring-4 focus:ring-accent/5 focus:border-accent/20 transition-all resize-none shadow-inner"
                            placeholder="Copy your context or artifact data here..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <button
                            onClick={handleCopy}
                            disabled={!text}
                            className={`absolute top-4 right-4 p-2.5 rounded-xl transition-all active:scale-90 shadow-lg ${copied ? 'bg-accent text-white' : 'bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-30'
                                }`}
                        >
                            {copied ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                    </div>

                    <button
                        onClick={() => window.open('https://lovable.dev', '_blank')}
                        className="w-full py-4 bg-accent text-white rounded-[16px] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-accent-hover transition-all shadow-xl shadow-accent/10 active:scale-[0.98] group"
                    >
                        <ExternalLink size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        Build in Lovable
                    </button>
                </div>
                <div className="pt-6 border-t border-slate-100 space-y-4">
                    <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Artifact Verification</h3>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={handleSave}
                            className={`flex flex-col items-center justify-center p-5 border-2 rounded-[20px] transition-all group relative overflow-hidden ${isCompleted
                                ? 'bg-accent/5 border-accent/20 text-accent'
                                : 'bg-white border-slate-100 hover:border-accent/20 hover:bg-accent/5'
                                }`}
                        >
                            <CheckCircle2 size={24} className={isCompleted ? 'text-accent' : 'text-slate-300 group-hover:text-accent transition-colors'} />
                            <span className="text-[10px] font-black mt-2 uppercase tracking-widest leading-none">It Worked</span>
                            {isCompleted && <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent"></div>}
                        </button>

                        <button className="flex flex-col items-center justify-center p-5 bg-white border-2 border-slate-100 rounded-[20px] hover:border-slate-300 hover:bg-slate-50 transition-all group">
                            <AlertCircle size={24} className="text-slate-300 group-hover:text-slate-600 transition-colors" />
                            <span className="text-[10px] font-black mt-2 uppercase tracking-widest text-slate-400 group-hover:text-slate-600 leading-none">Issue</span>
                        </button>
                    </div>

                    <button className="w-full py-4 border border-slate-200 rounded-[16px] text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:border-accent/30 hover:text-accent hover:bg-accent/5 transition-all bg-white group">
                        <ImagePlus size={18} className="group-hover:scale-110 transition-transform text-slate-300" />
                        ADD SCREENSHOT
                    </button>
                </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200">
                <div className="flex items-center gap-3 text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Version Control: v0.3.0</span>
                </div>
            </div>
        </aside>
    );
};
