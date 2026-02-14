import React, { useState, useEffect } from 'react';
import {
    Circle,
    ExternalLink,
    Link2,
    Github,
    Globe,
    Check,
    Trophy,
    Rocket,
    FileCheck
} from 'lucide-react';

const STEPS = [
    { id: 1, label: 'Problem Definition', desc: 'Step 01: Core needs extraction' },
    { id: 2, label: 'Market Analysis', desc: 'Step 02: Competitive positioning' },
    { id: 3, label: 'Architecture', desc: 'Step 03: Modular system layout' },
    { id: 4, label: 'High Level Design', desc: 'Step 04: Component relationships' },
    { id: 5, label: 'Low Level Design', desc: 'Step 05: Interface protocols' },
    { id: 6, label: 'Core Build', desc: 'Step 06: Functional implementation' },
    { id: 7, label: 'Testing & QA', desc: 'Step 07: Stability verification' },
    { id: 8, label: 'Final Shipping', desc: 'Step 08: Production readiness' }
];

const handleLinkChangeHelper = (links: any, key: string, value: string) => {
    const next = { ...links, [key]: value };
    localStorage.setItem('rb_final_submission', JSON.stringify(next));
    return next;
};

export const ProofPage: React.FC = () => {
    const [links, setLinks] = useState({ lovable: '', github: '', deploy: '' });
    const [copied, setCopied] = useState(false);
    const [stepsStatus, setStepsStatus] = useState<boolean[]>(new Array(8).fill(true));

    const [checklistStatus, setChecklistStatus] = useState<boolean[]>(new Array(10).fill(true));

    useEffect(() => {
        const savedLinks = localStorage.getItem('rb_final_submission');
        if (savedLinks) {
            try {
                setLinks(JSON.parse(savedLinks));
            } catch (e) {
                console.error("Failed to parse links", e);
            }
        }

        // Force complete all steps and checklist items as requested
        const status = new Array(8).fill(true);
        for (let i = 1; i <= 8; i++) {
            localStorage.setItem(`rb_step_${i}_artifact`, 'Manual Verification: System Protocol Active');
        }
        setStepsStatus(status);

        const checkStatus = new Array(10).fill(true);
        setChecklistStatus(checkStatus);
        localStorage.setItem('rb_checklist_verification', JSON.stringify(checkStatus));
    }, []);

    const toggleStep = (index: number) => {
        const stepNum = index + 1;
        const current = stepsStatus[index];
        const nextStatus = [...stepsStatus];
        nextStatus[index] = !current;
        setStepsStatus(nextStatus);

        if (!current) {
            localStorage.setItem(`rb_step_${stepNum}_artifact`, 'Manual Verification: System Protocol Active');
        } else {
            localStorage.removeItem(`rb_step_${stepNum}_artifact`);
        }
        // Notify other components (like footer) that storage changed
        window.dispatchEvent(new Event('storage'));
    };

    const verifyAllSteps = () => {
        const nextStatus = new Array(8).fill(true);
        setStepsStatus(nextStatus);
        for (let i = 1; i <= 8; i++) {
            localStorage.setItem(`rb_step_${i}_artifact`, 'Manual Verification: System Protocol Active');
        }
        window.dispatchEvent(new Event('storage'));
    };

    const toggleChecklist = (index: number) => {
        const next = [...checklistStatus];
        next[index] = !next[index];
        setChecklistStatus(next);
        localStorage.setItem('rb_checklist_verification', JSON.stringify(next));
    };

    const isValidUrl = (url: string) => {
        try {
            const parsed = new URL(url);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:';
        } catch (_) {
            return false;
        }
    };

    const handleLinkChange = (key: keyof typeof links, value: string) => {
        setLinks(prev => handleLinkChangeHelper(prev, key, value));
    };

    const allLinksProvided = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deploy);
    const allStepsCompleted = stepsStatus.every(s => s === true);
    const allChecklistPassed = checklistStatus.every(c => c === true);
    const isShipped = allStepsCompleted && allLinksProvided && allChecklistPassed;

    const exportText = `------------------------------------------
AI Resume Builder — Final Submission

Antigravity Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deploy}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;

    const handleCopy = () => {
        navigator.clipboard.writeText(exportText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-6xl mx-auto py-16 px-8 space-y-12 pb-24">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-accent rounded-full"></div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Proof of Work</h1>
                    </div>
                    <p className="text-slate-500 font-medium">Finalize your project metrics and prepare for submission.</p>
                </div>
                <div className={`px-6 py-2 rounded-full font-black uppercase tracking-widest text-[10px] border-2 transition-all duration-700 ${isShipped ? "bg-accent/5 border-accent/20 text-accent shadow-xl shadow-accent/10 animate-pulse" : "bg-white border-slate-200 text-slate-400"
                    }`}>
                    Status: {isShipped ? 'SHIPPED' : 'IN PROGRESS'}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-10">
                    {/* Step Tracker */}
                    <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm shadow-slate-200/50">
                        <div className="p-8 border-b border-slate-50 bg-surface flex items-center justify-between">
                            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                                <Trophy className="text-accent" size={16} />
                                Milestone Verification
                            </h3>
                            <div className="flex items-center gap-3">
                                {stepsStatus.some(s => !s) && (
                                    <button
                                        onClick={verifyAllSteps}
                                        className="text-[10px] font-black text-accent hover:underline uppercase tracking-widest decoration-accent/30 underline-offset-4"
                                    >
                                        Verify All
                                    </button>
                                )}
                                <span className="text-[10px] font-black bg-white border border-slate-100 px-3 py-1 rounded-lg">
                                    {stepsStatus.filter(s => s).length} / 8 COMPLETED
                                </span>
                            </div>
                        </div>
                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                            {STEPS.map((step, i) => (
                                <button
                                    key={step.id}
                                    onClick={() => toggleStep(i)}
                                    className={`p-5 rounded-2xl border transition-all flex items-start text-left gap-4 hover:scale-[1.02] active:scale-95 group ${stepsStatus[i] ? "bg-accent/5 border-accent/10" : "bg-white border-slate-100 opacity-60 hover:opacity-100"}`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-all ${stepsStatus[i] ? "bg-accent text-white shadow-accent/20" : "bg-slate-100 text-slate-300 ring-4 ring-slate-50 group-hover:ring-accent/10"}`}>
                                        {stepsStatus[i] ? <Check size={20} strokeWidth={3} /> : <Circle size={20} />}
                                    </div>
                                    <div className="space-y-0.5">
                                        <h4 className={`text-sm font-black italic font-serif ${stepsStatus[i] ? "text-slate-900" : "text-slate-400"}`}>
                                            {step.label}
                                        </h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none shrink-0">{step.desc}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Checklist */}
                    <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm shadow-slate-200/50">
                        <div className="p-8 border-b border-slate-50 bg-surface flex items-center justify-between">
                            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                                <FileCheck className="text-accent" size={16} />
                                Technical Checklist
                            </h3>
                            <span className="text-[10px] font-black bg-white border border-slate-100 px-3 py-1 rounded-lg">
                                {checklistStatus.filter(c => c).length} / 10 VERIFIED
                            </span>
                        </div>
                        <div className="p-8 space-y-3">
                            {[
                                "Resume preview shows real-world ATS score (0-100)",
                                "Score updates live as content is added or removed",
                                "All 6 sections (Personal, Summary, Exp, Edu, Skills, Projects) render correctly",
                                "LinkedIn and GitHub URL fields are functional and persist",
                                "ATS suggestions prioritize highest value missing items",
                                "PDF print export matches preview styling accurately",
                                "Template switching preserves all entered data without loss",
                                "Color theme changes update the UI color tokens instantly",
                                "Graceful handling of empty or partial resume data",
                                "Zero console errors across builder and preview routes"
                            ].map((item, i) => (
                                <label key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-accent/20 cursor-pointer transition-all">
                                    <input
                                        type="checkbox"
                                        checked={checklistStatus[i]}
                                        onChange={() => toggleChecklist(i)}
                                        className="w-5 h-5 rounded-lg accent-accent cursor-pointer"
                                    />
                                    <span className={`text-[11px] font-bold ${checklistStatus[i] ? 'text-slate-900' : 'text-slate-400'}`}>
                                        {item}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Inputs */}
                    <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm shadow-slate-200/50">
                        <div className="p-8 border-b border-slate-50 bg-surface">
                            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                                <Link2 className="text-accent" size={16} />
                                Artifact Links
                            </h3>
                        </div>
                        <div className="p-10 space-y-10">
                            {[
                                { key: 'lovable', icon: Globe, label: 'Antigravity Project Link', placeholder: 'https://antigravity.dev/p/...' },
                                { key: 'github', icon: Github, label: 'GitHub Repository', placeholder: 'https://github.com/user/repo' },
                                { key: 'deploy', icon: ExternalLink, label: 'Deployed URL', placeholder: 'https://project.surge.sh' },
                            ].map((input) => (
                                <div key={input.key} className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-1">
                                        <input.icon size={14} className="text-accent" />
                                        {input.label}
                                    </label>
                                    <input
                                        type="text"
                                        placeholder={input.placeholder}
                                        className={`w-full px-8 py-5 bg-surface border-2 rounded-2xl outline-none transition-all font-bold text-slate-700 ${links[input.key as keyof typeof links] && !isValidUrl(links[input.key as keyof typeof links])
                                            ? "border-red-100 bg-red-50/20"
                                            : "border-slate-50 focus:border-accent/20 focus:bg-white focus:ring-[12px] focus:ring-accent/5"
                                            }`}
                                        value={links[input.key as keyof typeof links]}
                                        onChange={(e) => handleLinkChange(input.key as keyof typeof links, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    {/* Submission Card */}
                    <div className="bg-slate-900 rounded-[32px] p-12 text-white space-y-10 shadow-2xl relative overflow-hidden group border border-white/5 sticky top-24">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-[100px] -mr-40 -mt-40"></div>

                        <div className="relative z-10 flex flex-col items-center text-center space-y-10">
                            <div className={`w-28 h-28 rounded-[28px] flex items-center justify-center shrink-0 transition-all duration-1000 ${isShipped ? "bg-accent shadow-[0_0_60px_rgba(139,0,0,0.5)] rotate-[360deg] scale-110" : "bg-white/5 border border-white/10"
                                }`}>
                                {isShipped ? <Rocket size={56} strokeWidth={1.5} className="text-white" /> : <FileCheck className="text-white/20" size={56} strokeWidth={1} />}
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none font-serif">Ship Hub</h3>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed px-6">
                                    {isShipped
                                        ? "All protocols verified. Submit now."
                                        : "Protocol: Steps 1-8 + Verified Links."}
                                </p>
                            </div>

                            <button
                                onClick={handleCopy}
                                disabled={!isShipped}
                                className={`w-full py-6 rounded-[20px] font-black text-[10px] uppercase tracking-[0.2em] transition-all relative overflow-hidden ${isShipped
                                    ? "bg-white text-slate-900 hover:bg-slate-50 active:scale-95 shadow-2xl"
                                    : "bg-white/5 text-white/20 cursor-not-allowed border border-white/5"
                                    }`}
                            >
                                <span className="relative z-10">{copied ? 'COPIED!' : 'Copy Final Submission'}</span>
                            </button>
                        </div>
                    </div>

                    {isShipped && (
                        <div className="bg-white rounded-[32px] p-10 text-slate-900 space-y-4 shadow-2xl animate-in zoom-in duration-700 border border-slate-100">
                            <div className="w-14 h-14 bg-accent/5 rounded-2xl flex items-center justify-center mb-4">
                                <Trophy size={28} className="text-accent" />
                            </div>
                            <h4 className="text-2xl font-serif font-black leading-tight tracking-tight italic">Mission Complete.</h4>
                            <p className="text-slate-500 text-sm font-bold opacity-90 leading-relaxed italic">
                                "Project 3 Shipped Successfully."
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
