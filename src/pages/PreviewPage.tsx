import React, { useState, useMemo } from 'react';
import { Mail, Phone, MapPin, Printer, Copy, CheckCircle2, AlertTriangle, ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Project {
    name: string;
    description: string;
    techStack: string[];
    liveUrl: string;
    githubUrl: string;
}

interface ResumeData {
    personal: { name: string; email: string; phone: string; location: string };
    summary: string;
    education: { school: string; degree: string; year: string }[];
    experience: { company: string; role: string; period: string; description: string }[];
    projects: Project[];
    skills: {
        technical: string[];
        soft: string[];
        tools: string[];
    };
    links: { github: string; linkedin: string };
}

type TemplateType = 'Classic' | 'Modern' | 'Minimal';

export const PreviewPage: React.FC = () => {
    const navigate = useNavigate();
    const [template] = useState<TemplateType>(() => {
        return (localStorage.getItem('resumeTemplate') as TemplateType) || 'Classic';
    });

    const [accentColor] = useState<string>(() => {
        return localStorage.getItem('resumeAccentColor') || 'hsl(168, 60%, 40%)';
    });

    const INITIAL_DATA: ResumeData = {
        personal: { name: 'Alex Thompson', email: 'alex.t@example.com', phone: '+1 (555) 000-0000', location: 'San Francisco, CA' },
        summary: 'Senior Software Engineer with 8+ years of experience in building scalable distributed systems and high-performance web applications. Expert in React, Node.js, and Cloud Architecture.',
        education: [{ school: 'Stanford University', degree: 'M.S. in Computer Science', year: '2016' }],
        experience: [{ company: 'Tech Giants Inc', role: 'Staff Engineer', period: '2019 - Present', description: 'Led the transition to microservices architecture, reducing latency by 40%.' }],
        projects: [{
            name: 'System Core v2',
            description: 'Real-time data processing engine handling 1M+ requests/sec.',
            techStack: ['Go', 'Redis', 'Docker'],
            liveUrl: '',
            githubUrl: 'github.com/alex/core'
        }],
        skills: {
            technical: ['React', 'TypeScript', 'Node.js', 'AWS'],
            soft: ['Leadership', 'System Design'],
            tools: ['Git', 'Docker', 'Kubernetes']
        },
        links: { github: 'github.com/alex-t', linkedin: 'linkedin.com/in/alext' }
    };

    const sanitizeResumeData = (saved: string | null): ResumeData => {
        if (!saved) return INITIAL_DATA;
        try {
            const parsed = JSON.parse(saved);
            const data = { ...INITIAL_DATA, ...parsed };

            data.personal = { ...INITIAL_DATA.personal, ...parsed.personal };
            data.links = { ...INITIAL_DATA.links, ...parsed.links };
            data.education = Array.isArray(parsed.education) ? parsed.education : INITIAL_DATA.education;
            data.experience = Array.isArray(parsed.experience) ? parsed.experience : INITIAL_DATA.experience;
            data.projects = Array.isArray(parsed.projects) ? parsed.projects.map((p: any) => ({
                name: p.name || '',
                description: p.description || '',
                techStack: Array.isArray(p.techStack) ? p.techStack : [],
                liveUrl: p.liveUrl || '',
                githubUrl: p.githubUrl || ''
            })) : INITIAL_DATA.projects;

            if (typeof parsed.skills === 'string') {
                data.skills = {
                    technical: parsed.skills.split(',').map((s: string) => s.trim()).filter((s: string) => s),
                    soft: [],
                    tools: []
                };
            } else if (parsed.skills && typeof parsed.skills === 'object') {
                data.skills = {
                    technical: Array.isArray(parsed.skills.technical) ? parsed.skills.technical : [],
                    soft: Array.isArray(parsed.skills.soft) ? parsed.skills.soft : [],
                    tools: Array.isArray(parsed.skills.tools) ? parsed.skills.tools : []
                };
            } else {
                data.skills = INITIAL_DATA.skills;
            }
            return data as ResumeData;
        } catch (e) {
            return INITIAL_DATA;
        }
    };

    const [data] = useState<ResumeData>(() => {
        return sanitizeResumeData(localStorage.getItem('resumeBuilderData'));
    });

    const [copied, setCopied] = useState(false);

    const isValid = useMemo(() => {
        const hasName = data.personal.name.trim().length > 0;
        const hasCore = data.experience.some(e => e.company.trim()) || data.projects.some(p => p.name.trim());
        return { ok: hasName && hasCore, missing: !hasName ? 'name' : 'experience/projects' };
    }, [data]);

    const handlePrint = () => {
        window.print();
    };

    const ats = useMemo(() => {
        let score = 0;
        const suggestions: { text: string; points: number }[] = [];

        if (data.personal.name.trim()) score += 10;
        else suggestions.push({ text: "Add your full name", points: 10 });

        if (data.personal.email.trim()) score += 10;
        else suggestions.push({ text: "Add a professional email", points: 10 });

        if (data.summary.trim().length > 50) score += 10;
        else suggestions.push({ text: "Add a longer professional summary", points: 10 });

        const hasExperience = data.experience.some(e => e.company.trim());
        if (hasExperience) {
            const hasBullets = data.experience.some(e => e.description.includes('\n') || e.description.includes('•') || e.description.includes('-'));
            if (hasBullets) score += 15;
            else suggestions.push({ text: "Use bullet points in experience", points: 15 });
        } else suggestions.push({ text: "Add professional experience", points: 15 });

        if (data.education.some(e => e.school.trim())) score += 10;
        else suggestions.push({ text: "Add education history", points: 10 });

        const totalSkills = data.skills.technical.length + data.skills.soft.length + data.skills.tools.length;
        if (totalSkills >= 5) score += 10;
        else suggestions.push({ text: "Add at least 5 skills", points: 10 });

        if (data.projects.some(p => p.name.trim())) score += 10;
        else suggestions.push({ text: "Include a project", points: 10 });

        if (data.personal.phone.trim()) score += 5;
        else suggestions.push({ text: "Add your phone number", points: 5 });

        if (data.links.linkedin?.trim()) score += 5;
        else suggestions.push({ text: "Add LinkedIn link", points: 5 });

        if (data.links.github?.trim()) score += 5;
        else suggestions.push({ text: "Add GitHub link", points: 5 });

        const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'established', 'created', 'managed'];
        const hasActionVerbs = actionVerbs.some(v => data.summary.toLowerCase().includes(v));
        if (hasActionVerbs) score += 10;
        else suggestions.push({ text: "Use action verbs in summary", points: 10 });

        return { score: Math.min(score, 100), suggestions };
    }, [data]);

    const copyAsText = () => {
        const text = `
${data.personal.name.toUpperCase()}
${data.personal.location} | ${data.personal.email} | ${data.personal.phone}
${data.links.github ? 'GitHub: ' + data.links.github : ''} ${data.links.linkedin ? '| LinkedIn: ' + data.links.linkedin : ''}

SUMMARY
${data.summary}

SKILLS
Technical: ${data.skills.technical.join(', ')}
Soft Skills: ${data.skills.soft.join(', ')}
Tools: ${data.skills.tools.join(', ')}

EXPERIENCE
${data.experience.map(exp => `
${exp.company.toUpperCase()}
${exp.role} | ${exp.period}
${exp.description}
`).join('\n')}

PROJECTS
${data.projects.map(proj => `
${proj.name.toUpperCase()}
Tech: ${proj.techStack.join(', ')}
${proj.githubUrl ? 'GitHub: ' + proj.githubUrl : ''} ${proj.liveUrl ? '| Live: ' + proj.liveUrl : ''}
${proj.description}
`).join('\n')}

EDUCATION
${data.education.map(edu => `
${edu.school}
${edu.degree} | ${edu.year}
`).join('\n')}
        `.trim();

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div
            className="bg-slate-100 min-h-[calc(100vh-64px)] py-12 px-6 md:px-12 overflow-y-auto print:p-0 print:bg-white"
            style={{ '--accent': accentColor } as React.CSSProperties}
        >
            <div className="max-w-4xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-6 print:hidden">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/builder')} className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-slate-900 transition-all hover:shadow-lg"><ArrowLeft size={20} /></button>
                    <div>
                        <h2 className="text-xl font-black font-serif italic text-slate-900">Final Preview</h2>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Template: {template} • Accent: <span style={{ color: 'var(--accent)' }}>{accentColor}</span></p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={copyAsText} className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all active:scale-95">{copied ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Copy size={16} />} {copied ? 'Copied!' : 'Copy as Text'}</button>
                    <button onClick={handlePrint} className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"><Printer size={16} /> Print / Save PDF</button>
                </div>
            </div>

            {isValid.ok && (
                <div className="max-w-4xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
                    <div className="md:col-span-1 bg-white p-8 rounded-[32px] shadow-sm border border-slate-200/50 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="relative w-32 h-32 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                                <circle
                                    cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent"
                                    strokeDasharray={364.4}
                                    strokeDashoffset={364.4 - (364.4 * ats.score) / 100}
                                    strokeLinecap="round"
                                    className={`transition-all duration-1000 ${ats.score <= 40 ? 'text-rose-500' : ats.score <= 70 ? 'text-amber-500' : 'text-emerald-500'}`}
                                />
                            </svg>
                            <span className="absolute text-3xl font-black italic font-serif leading-none tracking-tighter">{ats.score}</span>
                        </div>
                        <div>
                            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${ats.score <= 40 ? 'text-rose-500' : ats.score <= 70 ? 'text-amber-500' : 'text-emerald-500'}`}>
                                {ats.score <= 40 ? 'Needs Work' : ats.score <= 70 ? 'Getting There' : 'Strong Resume'}
                            </p>
                            <h3 className="text-sm font-black text-slate-900 mt-1">ATS Optimization Score</h3>
                        </div>
                    </div>

                    <div className="md:col-span-2 bg-white p-8 rounded-[32px] shadow-sm border border-slate-200/50 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Improvement Protocol</h3>
                            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-slate-50 text-slate-400 rounded-full">{ats.suggestions.length} Suggestions</span>
                        </div>
                        <div className="grid grid-cols-1 gap-3 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                            {ats.suggestions.length > 0 ? ats.suggestions.map((s, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100/50 hover:border-accent/10 transition-colors group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent/20 group-hover:bg-accent transition-colors" />
                                        <span className="text-[11px] font-bold text-slate-600 tracking-tight">{s.text}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-accent/40 group-hover:text-accent transition-colors">+{s.points} pts</span>
                                </div>
                            )) : (
                                <div className="flex flex-col items-center justify-center py-8 space-y-2 opacity-40">
                                    <CheckCircle2 size={32} />
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em]">Perfect Score Achieved</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {!isValid.ok && (
                <div className="max-w-4xl mx-auto mb-8 p-6 bg-rose-50 border border-rose-100 rounded-[32px] flex items-center gap-6 print:hidden">
                    <div className="w-14 h-14 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600 shrink-0"><AlertTriangle size={24} /></div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-widest text-rose-800">Critical Foundation Missing</p>
                        <p className="text-[10px] font-medium text-rose-600 mt-1 uppercase tracking-tight">Your {isValid.missing} is required for a valid export.</p>
                    </div>
                </div>
            )}

            <div id="resume-content" className={`max-w-4xl mx-auto bg-white shadow-2xl text-slate-900 border border-slate-200 transition-all duration-700 print:shadow-none print:border-none print:m-0 print:max-w-none
                ${template === 'Classic' ? 'p-16 space-y-12' : ''}
                ${template === 'Modern' ? 'p-0 flex flex-col' : ''}
                ${template === 'Minimal' ? 'p-16 space-y-8 font-light' : ''}
            `}>
                {template === 'Classic' && (
                    <>
                        <header className="space-y-4">
                            <h1 className="text-5xl font-black italic font-serif leading-none tracking-tight uppercase border-b-4 border-slate-900 pb-4 print:border-slate-300">{data.personal.name || 'Your Full Name'}</h1>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
                                {data.personal.location && <div className="flex items-center gap-1.5"><MapPin size={12} className="text-[var(--accent)] print:text-black" /> {data.personal.location}</div>}
                                {data.personal.email && <div className="flex items-center gap-1.5"><Mail size={12} className="text-[var(--accent)] print:text-black" /> {data.personal.email}</div>}
                                {data.personal.phone && <div className="flex items-center gap-1.5"><Phone size={12} className="text-[var(--accent)] print:text-black" /> {data.personal.phone}</div>}
                            </div>
                        </header>

                        {(data.skills.technical.length > 0 || data.skills.soft.length > 0 || data.skills.tools.length > 0) && (
                            <section className="space-y-4">
                                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--accent)] border-b border-slate-100 pb-2 italic font-serif print:text-black print:border-slate-300">Expertise</h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {data.skills.technical.length > 0 && <div className="flex flex-wrap gap-2">{data.skills.technical.map(s => <span key={s} className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase rounded-md">{s}</span>)}</div>}
                                    <div className="flex gap-8">
                                        {data.skills.soft.length > 0 && <div className="flex flex-wrap gap-2">{data.skills.soft.map(s => <span key={s} className="text-[11px] font-bold text-slate-700 italic border-l-2 border-[var(--accent)]/20 pl-2 print:border-slate-300">{s}</span>)}</div>}
                                        {data.skills.tools.length > 0 && <div className="flex flex-wrap gap-2">{data.skills.tools.map(s => <span key={s} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-tighter">{s}</span>)}</div>}
                                    </div>
                                </div>
                            </section>
                        )}

                        {data.experience.some(e => e.company) && (
                            <section className="space-y-8">
                                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--accent)] border-b border-slate-100 pb-2 italic font-serif print:text-black print:border-slate-300">Experience</h2>
                                <div className="space-y-8">
                                    {data.experience.map((exp, i) => exp.company && (
                                        <div key={i} className="space-y-3 break-inside-avoid">
                                            <div className="flex justify-between items-end">
                                                <h3 className="text-2xl font-black italic font-serif leading-none tracking-tight">{exp.company}</h3>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{exp.period}</span>
                                            </div>
                                            <p className="text-xs font-black uppercase tracking-widest text-[var(--accent)] italic print:text-black">{exp.role}</p>
                                            <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.projects.some(p => p.name) && (
                            <section className="space-y-8">
                                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--accent)] border-b border-slate-100 pb-2 italic font-serif print:text-black print:border-slate-300">Projects</h2>
                                <div className="grid grid-cols-1 gap-6">
                                    {data.projects.map((proj, i) => proj.name && (
                                        <div key={i} className="p-6 bg-slate-50 rounded-sm border-l-4 border-slate-900 break-inside-avoid print:bg-white print:border-slate-300">
                                            <div className="flex justify-between items-center mb-2">
                                                <h3 className="text-xl font-black italic font-serif leading-none">{proj.name}</h3>
                                                <div className="flex gap-4 print:hidden">
                                                    {proj.githubUrl && <Github size={16} />}
                                                    {proj.liveUrl && <ExternalLink size={16} />}
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium italic text-slate-600 mb-2">"{proj.description}"</p>
                                            <div className="flex flex-wrap gap-2">
                                                {proj.techStack.map(s => <span key={s} className="text-[9px] font-black uppercase tracking-widest text-[var(--accent)] print:text-black">{s}</span>)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.education.some(e => e.school) && (
                            <section className="space-y-6">
                                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--accent)] border-b border-slate-100 pb-2 italic font-serif print:text-black print:border-slate-300">Education</h2>
                                <div className="space-y-4">
                                    {data.education.map((edu, i) => edu.school && (
                                        <div key={i} className="flex justify-between items-baseline break-inside-avoid">
                                            <div>
                                                <h4 className="text-sm font-black uppercase tracking-tight text-slate-900">{edu.school}</h4>
                                                <p className="text-xs text-slate-500 font-medium italic">{edu.degree}</p>
                                            </div>
                                            <span className="text-[10px] font-black text-slate-400">{edu.year}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                )}

                {template === 'Modern' && (
                    <div className="flex-1 flex flex-col h-full print:min-h-0">
                        <div className="bg-slate-900 text-white p-12 space-y-6 print:bg-white print:text-slate-900 print:border-b-2 print:border-slate-900">
                            <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">{data.personal.name || 'Your Name'}</h1>
                            <div className="flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent)] print:text-slate-600">
                                {data.personal.location && <span>{data.personal.location}</span>}
                                {data.personal.email && <span>{data.personal.email}</span>}
                            </div>
                        </div>
                        <div className="flex-1 p-12 flex gap-10">
                            <div className="flex-1 space-y-10">
                                <section className="space-y-6">
                                    <h2 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 italic">Experience</h2>
                                    <div className="space-y-8">
                                        {data.experience.map((exp, i) => exp.company && (
                                            <div key={i} className="space-y-2 break-inside-avoid">
                                                <div className="flex justify-between items-baseline">
                                                    <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">{exp.company}</h3>
                                                    <span className="text-[10px] font-black text-slate-400">{exp.period}</span>
                                                </div>
                                                <p className="text-sm text-slate-600 leading-relaxed font-medium">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                                <section className="space-y-6">
                                    <h2 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 italic">Projects</h2>
                                    <div className="space-y-6">
                                        {data.projects.map((proj, i) => proj.name && (
                                            <div key={i} className="space-y-2 break-inside-avoid">
                                                <h3 className="text-sm font-black uppercase italic">{proj.name}</h3>
                                                <p className="text-xs text-slate-500 font-medium">{proj.description}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {proj.techStack.map(s => <span key={s} className="px-2 py-0.5 bg-[var(--accent)]/10 text-[var(--accent)] text-[9px] font-black uppercase italic rounded-sm print:text-black print:bg-slate-100">{s}</span>)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                                {data.education.some(e => e.school) && (
                                    <section className="space-y-6">
                                        <h2 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 italic">Education</h2>
                                        <div className="space-y-6">
                                            {data.education.map((edu, i) => edu.school && (
                                                <div key={i} className="space-y-1 break-inside-avoid">
                                                    <h3 className="text-sm font-black text-slate-900">{edu.school}</h3>
                                                    <div className="flex justify-between text-xs text-slate-500">
                                                        <span>{edu.degree}</span>
                                                        <span className="font-bold">{edu.year}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </div>
                            <div className="w-64 bg-slate-50 p-8 space-y-10 border-l border-slate-100 -my-12 -mr-12 print:my-0 print:bg-white print:border-slate-200">
                                <section className="space-y-4">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-accent print:text-slate-600 italic">Expertise</h2>
                                    <div className="space-y-6">
                                        {data.skills.technical.map(s => <div key={s} className="text-[10px] font-black text-slate-900 uppercase border-b border-slate-100 pb-1">{s}</div>)}
                                        {data.skills.tools.map(s => <div key={s} className="text-[9px] font-bold text-slate-400 uppercase">{s}</div>)}
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                )}

                {template === 'Minimal' && (
                    <div className="space-y-12 p-16 print:p-0">
                        <header className="text-center space-y-6">
                            <h1 className="text-4xl font-black uppercase tracking-[0.5em] border-b border-slate-100 pb-8 print:border-slate-300">{data.personal.name || 'Your Name'}</h1>
                            <div className="flex justify-center gap-8 text-[9px] font-black uppercase tracking-widest text-slate-400 print:text-slate-600">
                                {data.personal.email && <span>{data.personal.email}</span>}
                                {data.personal.location && <span>{data.personal.location}</span>}
                            </div>
                        </header>
                        <section className="space-y-12">
                            {data.experience.some(e => e.company) && (
                                <div className="space-y-8">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 text-center">Trajectory</h2>
                                    {data.experience.map((exp, i) => exp.company && (
                                        <div key={i} className="flex gap-12 items-start max-w-2xl mx-auto break-inside-avoid">
                                            <div className="w-24 shrink-0 text-[10px] font-black uppercase text-slate-400 pt-1">{exp.period}</div>
                                            <p className="text-xs text-slate-500 italic leading-relaxed font-medium">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {data.projects.some(p => p.name) && (
                                <div className="space-y-8">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 text-center">Creations</h2>
                                    {data.projects.map((proj, i) => proj.name && (
                                        <div key={i} className="text-center space-y-2 max-w-lg mx-auto break-inside-avoid">
                                            <h3 className="text-xs font-black uppercase tracking-widest">{proj.name}</h3>
                                            <p className="text-[11px] text-slate-400 font-medium italic">"{proj.description}"</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {data.education.some(e => e.school) && (
                                <div className="space-y-8">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 text-center">Academics</h2>
                                    {data.education.map((edu, i) => edu.school && (
                                        <div key={i} className="text-center break-inside-avoid">
                                            <h3 className="text-xs font-black uppercase tracking-widest">{edu.school}</h3>
                                            <p className="text-[11px] text-slate-400">{edu.degree} | {edu.year}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                )}

                <div className="pt-20 border-t border-slate-50 text-center space-y-4 mt-auto p-16 print:pt-10 print:pb-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-200 leading-none print:text-slate-400">Hardened Architecture // KodNest Core</p>
                </div>
            </div>

            <style>{`
                @media print {
                    @page { margin: 20mm; size: A4; }
                    body { background: white !important; }
                    .print\\:hidden { display: none !important; }
                    #resume-content { box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important; width: 100% !important; }
                    .text-accent, .text-\\[var\\(--accent\\)\\] { color: #000 !important; border-color: #000 !important; }
                    .bg-slate-900 { background: white !important; color: black !important; border-bottom: 2px solid black !important; }
                    .bg-\\[var\\(--accent\\)\\]\\/10 { background: transparent !important; border: 1px solid #eee !important; }
                }
            `}</style>
        </div>
    );
};
