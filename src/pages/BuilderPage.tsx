import React, { useState, useEffect, useMemo } from 'react';
import {
    User, FileText, GraduationCap, Briefcase, Code, Plus,
    Database, Sparkles, Trash2, Github, MapPin, Mail, Phone,
    ExternalLink, Layout, AlertCircle, ChevronDown, ChevronUp, X, Loader2, CheckCircle2
} from 'lucide-react';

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

const INITIAL_DATA: ResumeData = {
    personal: { name: '', email: '', phone: '', location: '' },
    summary: '',
    education: [{ school: '', degree: '', year: '' }],
    experience: [{ company: '', role: '', period: '', description: '' }],
    projects: [],
    skills: {
        technical: [],
        soft: [],
        tools: []
    },
    links: { github: '', linkedin: '' }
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

export const BuilderPage: React.FC = () => {
    const [template, setTemplate] = useState<TemplateType>(() => {
        return (localStorage.getItem('resumeTemplate') as TemplateType) || 'Classic';
    });

    const [accentColor, setAccentColor] = useState<string>(() => {
        return localStorage.getItem('resumeAccentColor') || 'hsl(168, 60%, 40%)';
    });

    const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });

    const [data, setData] = useState<ResumeData>(() => {
        return sanitizeResumeData(localStorage.getItem('resumeBuilderData'));
    });

    const [isSuggesting, setIsSuggesting] = useState(false);
    const [expandedProjects, setExpandedProjects] = useState<number[]>([]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(data));
    }, [data]);

    useEffect(() => {
        localStorage.setItem('resumeTemplate', template);
    }, [template]);

    useEffect(() => {
        localStorage.setItem('resumeAccentColor', accentColor);
    }, [accentColor]);

    const showToast = (message: string) => {
        setToast({ message, show: true });
        setTimeout(() => setToast({ message: '', show: false }), 3000);
    };

    const colorThemes = [
        { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
        { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
        { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
        { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
        { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' },
    ];

    const loadSampleData = () => {
        setData({
            personal: { name: 'Alex Thompson', email: 'alex.t@example.com', phone: '+1 (555) 042-9981', location: 'San Francisco, CA' },
            summary: 'Senior Software Engineer with 8+ years of experience in building scalable distributed systems and high-performance web applications. Expert in React, Node.js, and Cloud Architecture. Passionate about engineering excellence and mentoring high-performing teams to deliver 10x impact.',
            education: [{ school: 'Stanford University', degree: 'M.S. in Computer Science', year: '2016' }],
            experience: [
                { company: 'Tech Giants Inc', role: 'Staff Engineer', period: '2019 - Present', description: 'Led the transition to microservices architecture, reducing latency by 40%. Mentored 12+ junior engineers and improved CI/CD efficiency by 25%.' },
                { company: 'Startup Hub', role: 'Senior Developer', period: '2016 - 2019', description: 'Built core features for a fintech platform handling 50k+ daily transactions with 99.99% uptime.' }
            ],
            projects: [
                {
                    name: 'System Core v2',
                    description: 'Real-time data processing engine handling 1M+ requests/sec with low-latency Go backend.',
                    techStack: ['Go', 'Redis', 'Docker'],
                    liveUrl: '',
                    githubUrl: 'github.com/alex/core'
                }
            ],
            skills: {
                technical: ['React', 'TypeScript', 'Node.js', 'AWS', 'Kubernetes'],
                soft: ['Mentoring', 'Architecture'],
                tools: ['Git', 'Docker', 'GraphQL']
            },
            links: { github: 'github.com/alex-t', linkedin: 'linkedin.com/in/alext' }
        });
    };

    const actionVerbs = ['Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created', 'Optimized', 'Automated'];

    const checkBullet = (text: string) => {
        const trimmed = text.trim();
        if (!trimmed) return null;
        const firstWord = trimmed.split(' ')[0];
        const startsWithVerb = actionVerbs.some(verb => firstWord.toLowerCase() === verb.toLowerCase());
        const hasNumber = /\d+(%|k|M|x|X|s|h|d|w|m|y)?/i.test(trimmed);
        return { startsWithVerb, hasNumber };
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

        return { score: Math.min(score, 100), suggestions: suggestions.slice(0, 3) };
    }, [data]);

    const updateArrayField = (section: 'education' | 'experience' | 'projects', index: number, field: string, value: any) => {
        const newList = [...data[section]] as any[];
        newList[index] = { ...newList[index], [field]: value };
        setData({ ...data, [section]: newList });
    };

    const addItem = (section: 'education' | 'experience' | 'projects') => {
        const templates = {
            education: { school: '', degree: '', year: '' },
            experience: { company: '', role: '', period: '', description: '' },
            projects: { name: '', description: '', techStack: [], liveUrl: '', githubUrl: '' }
        };
        const newItem = templates[section];
        setData({ ...data, [section]: [...data[section], newItem] as any[] });
        if (section === 'projects') {
            setExpandedProjects([...expandedProjects, data.projects.length]);
        }
    };

    const removeItem = (section: 'education' | 'experience' | 'projects', index: number) => {
        const newList = data[section].filter((_: any, i: number) => i !== index);
        setData({ ...data, [section]: newList } as any);
    };

    const suggestSkills = () => {
        setIsSuggesting(true);
        setTimeout(() => {
            setData((prev: ResumeData) => ({
                ...prev,
                skills: {
                    technical: [...new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])],
                    soft: [...new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])],
                    tools: [...new Set([...prev.skills.tools, "Git", "Docker", "AWS"])]
                }
            }));
            setIsSuggesting(false);
        }, 1000);
    };

    const toggleProject = (index: number) => {
        setExpandedProjects((prev: number[]) =>
            prev.includes(index) ? prev.filter((i: number) => i !== index) : [...prev, index]
        );
    };

    const SkillTagInput = ({ category, label }: { category: keyof ResumeData['skills'], label: string }) => {
        const [input, setInput] = useState('');

        const addSkill = (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' && input.trim()) {
                if (!data.skills[category].includes(input.trim())) {
                    setData({
                        ...data,
                        skills: {
                            ...data.skills,
                            [category]: [...data.skills[category], input.trim()]
                        }
                    });
                }
                setInput('');
            }
        };

        const removeSkill = (skill: string) => {
            setData({
                ...data,
                skills: {
                    ...data.skills,
                    [category]: data.skills[category].filter((s: string) => s !== skill)
                }
            });
        };

        return (
            <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>{label} ({data.skills[category].length})</span>
                </div>
                <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100 focus-within:bg-white focus-within:shadow-lg transition-all">
                    {data.skills[category].map(skill => (
                        <span key={skill} className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700">
                            {skill}
                            <button onClick={() => removeSkill(skill)} className="text-slate-300 hover:text-accent"><X size={12} /></button>
                        </span>
                    ))}
                    <input
                        type="text"
                        placeholder="Type and press Enter..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={addSkill}
                        className="flex-1 bg-transparent text-xs outline-none min-w-[120px]"
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-surface">
            <div className="w-[45%] h-full bg-white border-r border-slate-100 overflow-y-auto p-12 custom-scrollbar relative">
                <div className="max-w-xl mx-auto space-y-12 pb-20">
                    <div className="flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md py-4 z-20 border-b border-slate-50">
                        <h2 className="text-2xl font-black italic font-serif tracking-tight text-slate-900 uppercase underline decoration-accent/10 underline-offset-8">Editor</h2>
                        <button
                            onClick={loadSampleData}
                            className="flex items-center gap-2 px-4 py-2 bg-accent/5 border border-accent/10 rounded-xl text-accent text-[10px] font-black uppercase tracking-widest hover:bg-accent/10 transition-all active:scale-95"
                        >
                            <Database size={14} />
                            Load Sample Data
                        </button>
                    </div>

                    <section className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                            <Layout size={16} className="text-slate-400" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Layout Template</h3>
                        </div>
                        <div className="flex bg-slate-50 p-1.5 rounded-2xl gap-2">
                            {(['Classic', 'Modern', 'Minimal'] as const).map((t) => (
                                <button key={t} onClick={() => setTemplate(t)} className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${template === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{t}</button>
                            ))}
                        </div>
                    </section>

                    <section className="bg-slate-900 rounded-3xl p-8 text-white space-y-6 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <span className="text-[10px] font-black uppercase tracking-widest text-accent">ATS Readiness Score</span>
                                <h3 className="text-4xl font-black font-serif italic">{ats.score}<span className="text-lg opacity-30">/100</span></h3>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                                <svg className="w-16 h-16 -rotate-90">
                                    <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-slate-800" />
                                    <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="4" strokeDasharray={175.9} strokeDashoffset={175.9 - (175.9 * ats.score) / 100} className="text-accent transition-all duration-1000" />
                                </svg>
                                <Sparkles className="absolute text-accent" size={20} />
                            </div>
                        </div>
                        {ats.suggestions.length > 0 && (
                            <div className="space-y-4 pt-4 border-t border-white/5">
                                <div className="flex items-center justify-between">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Top 3 Improvements</p>
                                    <AlertCircle size={14} className="text-accent" />
                                </div>
                                <div className="space-y-2">
                                    {ats.suggestions.map((s, i) => (
                                        <div key={i} className="flex items-center gap-3 text-xs font-medium bg-white/5 px-4 py-3 rounded-xl border border-white/5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                                            {s.text} (+{s.points})
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-900 rounded-lg text-white shadow-xl shadow-slate-200"><User size={16} /></div>
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 font-serif italic">Personal Information</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Full Name" className="w-full" value={data.personal.name} onChange={(e) => setData({ ...data, personal: { ...data.personal, name: e.target.value } })} />
                            <input type="email" placeholder="Email" className="w-full" value={data.personal.email} onChange={(e) => setData({ ...data, personal: { ...data.personal, email: e.target.value } })} />
                            <input type="text" placeholder="Phone" className="w-full" value={data.personal.phone} onChange={(e) => setData({ ...data, personal: { ...data.personal, phone: e.target.value } })} />
                            <input type="text" placeholder="Location" className="w-full" value={data.personal.location} onChange={(e) => setData({ ...data, personal: { ...data.personal, location: e.target.value } })} />
                            <input type="text" placeholder="LinkedIn URL" className="w-full" value={data.links.linkedin} onChange={(e) => setData({ ...data, links: { ...data.links, linkedin: e.target.value } })} />
                            <input type="text" placeholder="GitHub URL" className="w-full" value={data.links.github} onChange={(e) => setData({ ...data, links: { ...data.links, github: e.target.value } })} />
                        </div>
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-900 rounded-lg text-white shadow-xl shadow-slate-200"><FileText size={16} /></div>
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 font-serif italic">Professional Summary</h3>
                        </div>
                        <textarea placeholder="Professional Summary..." className="w-full h-40 resize-none px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-accent/10 focus:bg-white outline-none transition-all font-medium text-slate-700" value={data.summary} onChange={(e) => setData({ ...data, summary: e.target.value })} />
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-900 rounded-lg text-white shadow-xl shadow-slate-200"><Code size={16} /></div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 font-serif italic">Skills & Expertise</h3>
                            </div>
                            <button
                                onClick={suggestSkills}
                                disabled={isSuggesting}
                                className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all disabled:opacity-50"
                            >
                                {isSuggesting ? <Loader2 className="animate-spin" size={14} /> : <Sparkles size={14} />}
                                Suggest Skills
                            </button>
                        </div>
                        <div className="space-y-8">
                            <SkillTagInput category="technical" label="Technical Skills" />
                            <SkillTagInput category="soft" label="Soft Skills" />
                            <SkillTagInput category="tools" label="Tools & Technologies" />
                        </div>
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-900 rounded-lg text-white shadow-xl shadow-slate-200"><Layout size={16} /></div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 font-serif italic">Projects</h3>
                            </div>
                            <button onClick={() => addItem('projects')} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all text-slate-400 group"><Plus size={16} className="group-hover:rotate-90 transition-transform" /></button>
                        </div>
                        <div className="space-y-4">
                            {data.projects.map((proj: Project, i: number) => {
                                const isExpanded = expandedProjects.includes(i);
                                return (
                                    <div key={i} className="bg-surface/50 rounded-[28px] border border-slate-100 overflow-hidden transition-all hover:bg-white hover:shadow-xl">
                                        <div className="p-6 flex items-center justify-between cursor-pointer" onClick={() => toggleProject(i)}>
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-xl transition-all ${isExpanded ? 'bg-accent text-white shadow-lg shadow-accent/30' : 'bg-slate-100 text-slate-400'}`}><Code size={16} /></div>
                                                <h4 className="font-serif font-black italic text-lg text-slate-900">{proj.name || 'New Project'}</h4>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button onClick={(e) => { e.stopPropagation(); removeItem('projects', i); }} className="p-2 text-slate-300 hover:text-accent"><Trash2 size={16} /></button>
                                                {isExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                                            </div>
                                        </div>
                                        {isExpanded && (
                                            <div className="p-6 pt-0 space-y-4 animate-in slide-in-from-top-4 duration-300">
                                                <input type="text" placeholder="Project Title" className="w-full" value={proj.name} onChange={(e) => updateArrayField('projects', i, 'name', e.target.value)} />
                                                <div className="space-y-2">
                                                    <textarea
                                                        placeholder="Project Description..."
                                                        maxLength={200}
                                                        className="w-full h-24 resize-none"
                                                        value={proj.description}
                                                        onChange={(e) => updateArrayField('projects', i, 'description', e.target.value)}
                                                    />
                                                    <div className="text-[10px] font-black uppercase text-slate-300 text-right">{proj.description.length}/200</div>
                                                </div>

                                                <div className="space-y-3">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Tech Stack</p>
                                                    <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                                        {proj.techStack.map((tech: string) => (
                                                            <span key={tech} className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700">
                                                                {tech}
                                                                <button onClick={() => updateArrayField('projects', i, 'techStack', proj.techStack.filter((t: string) => t !== tech))} className="text-slate-300 hover:text-accent"><X size={12} /></button>
                                                            </span>
                                                        ))}
                                                        <input
                                                            type="text"
                                                            placeholder="Add tech..."
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                                                                    if (!proj.techStack.includes(e.currentTarget.value.trim())) {
                                                                        updateArrayField('projects', i, 'techStack', [...proj.techStack, e.currentTarget.value.trim()]);
                                                                    }
                                                                    e.currentTarget.value = '';
                                                                }
                                                            }}
                                                            className="flex-1 bg-transparent text-xs outline-none min-w-[100px]"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Live URL</p>
                                                        <input type="text" placeholder="https://..." value={proj.liveUrl} onChange={(e) => updateArrayField('projects', i, 'liveUrl', e.target.value)} />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">GitHub URL</p>
                                                        <input type="text" placeholder="github.com/..." value={proj.githubUrl} onChange={(e) => updateArrayField('projects', i, 'githubUrl', e.target.value)} />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-900 rounded-lg text-white shadow-xl shadow-slate-200"><Briefcase size={16} /></div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 font-serif italic">Experience</h3>
                            </div>
                            <button onClick={() => addItem('experience')} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all text-slate-400 group"><Plus size={16} className="group-hover:rotate-90 transition-transform" /></button>
                        </div>
                        {data.experience.map((exp: any, i: number) => {
                            const bulletAnalysis = checkBullet(exp.description);
                            return (
                                <div key={i} className="space-y-4 bg-surface/50 p-6 rounded-[24px] border border-slate-100 relative group/card hover:bg-white hover:shadow-xl transition-all">
                                    <button onClick={() => removeItem('experience', i)} className="absolute top-4 right-4 p-2 text-slate-200 hover:text-accent opacity-0 group-hover/card:opacity-100 transition-all"><Trash2 size={14} /></button>
                                    <input type="text" placeholder="Company" className="w-full font-serif font-black italic text-lg" value={exp.company} onChange={(e) => updateArrayField('experience', i, 'company', e.target.value)} />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="Role" className="text-xs font-black uppercase tracking-widest text-accent" value={exp.role} onChange={(e) => updateArrayField('experience', i, 'role', e.target.value)} />
                                        <input type="text" placeholder="Period" className="text-xs font-bold text-slate-400" value={exp.period} onChange={(e) => updateArrayField('experience', i, 'period', e.target.value)} />
                                    </div>
                                    <textarea placeholder="Describe measurable impact..." className="w-full h-32 resize-none bg-transparent outline-none font-medium text-slate-700" value={exp.description} onChange={(e) => updateArrayField('experience', i, 'description', e.target.value)} />
                                    {bulletAnalysis && (
                                        <div className="flex flex-wrap gap-2">
                                            {!bulletAnalysis.startsWithVerb && <span className="text-[8px] font-black uppercase tracking-widest px-2 py-1 bg-accent/5 text-accent rounded-lg">Start with action verb</span>}
                                            {!bulletAnalysis.hasNumber && <span className="text-[8px] font-black uppercase tracking-widest px-2 py-1 bg-amber-50 text-amber-600 rounded-lg">Add measurable impact</span>}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-900 rounded-lg text-white shadow-xl shadow-slate-200"><GraduationCap size={16} /></div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 font-serif italic">Education</h3>
                            </div>
                            <button onClick={() => addItem('education')} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all text-slate-400 group"><Plus size={16} className="group-hover:rotate-90 transition-transform" /></button>
                        </div>
                        {data.education.map((edu: any, i: number) => (
                            <div key={i} className="grid grid-cols-2 gap-4 bg-surface/50 p-6 rounded-[24px] border border-slate-100 relative group/card hover:bg-white transition-all">
                                <button onClick={() => removeItem('education', i)} className="absolute top-4 right-4 p-2 text-slate-200 hover:text-accent opacity-0 group-hover/card:opacity-100 transition-all"><Trash2 size={14} /></button>
                                <input type="text" placeholder="School" className="col-span-2 font-serif font-black italic text-lg" value={edu.school} onChange={(e) => updateArrayField('education', i, 'school', e.target.value)} />
                                <input type="text" placeholder="Degree" className="text-xs font-black uppercase text-slate-600" value={edu.degree} onChange={(e) => updateArrayField('education', i, 'degree', e.target.value)} />
                                <input type="text" placeholder="Year" className="text-xs font-bold text-slate-400" value={edu.year} onChange={(e) => updateArrayField('education', i, 'year', e.target.value)} />
                            </div>
                        ))}
                    </section>
                </div>
            </div >

            <div className="flex-1 h-full p-8 md:p-12 flex flex-col items-center overflow-y-auto bg-slate-100 scroll-smooth custom-scrollbar">
                {/* Template & Color Selectors */}
                <div className="w-full max-w-[800px] mb-8 space-y-6">
                    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex-1 space-y-4">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Layout Template</h4>
                            <div className="flex gap-4">
                                {(['Classic', 'Modern', 'Minimal'] as const).map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setTemplate(t)}
                                        className={`group relative w-[120px] aspect-[1/1.414] rounded-lg border-2 transition-all p-1.5 overflow-hidden ${template === t ? 'border-accent shadow-lg shadow-accent/10' : 'border-slate-100 hover:border-slate-200 bg-slate-50'}`}
                                    >
                                        <div className="w-full h-full bg-white rounded-md shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col p-1.5 gap-1">
                                            {t === 'Classic' && (
                                                <>
                                                    <div className="h-1 bg-slate-200 w-full mb-1"></div>
                                                    <div className="space-y-1">
                                                        <div className="h-[2px] bg-slate-100 w-full"></div>
                                                        <div className="h-[2px] bg-slate-100 w-3/4"></div>
                                                        <div className="h-[2px] bg-slate-100 w-full"></div>
                                                    </div>
                                                </>
                                            )}
                                            {t === 'Modern' && (
                                                <div className="flex h-full gap-1">
                                                    <div className="w-1/3 bg-slate-100 rounded-sm"></div>
                                                    <div className="flex-1 space-y-1 py-1">
                                                        <div className="h-[2px] bg-slate-100 w-full"></div>
                                                        <div className="h-[2px] bg-slate-100 w-full"></div>
                                                    </div>
                                                </div>
                                            )}
                                            {t === 'Minimal' && (
                                                <div className="flex flex-col h-full items-center pt-2 gap-2">
                                                    <div className="h-1 bg-slate-200 w-1/2"></div>
                                                    <div className="space-y-1 w-full">
                                                        <div className="h-[2px] bg-slate-50 w-full"></div>
                                                        <div className="h-[2px] bg-slate-50 w-full"></div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="absolute bottom-2 left-0 right-0 text-center">
                                            <span className={`text-[8px] font-black uppercase tracking-tighter ${template === t ? 'text-accent' : 'text-slate-400'}`}>{t}</span>
                                        </div>
                                        {template === t && (
                                            <div className="absolute top-1 right-1 bg-accent text-white rounded-full p-0.5 shadow-md">
                                                <CheckCircle2 size={10} strokeWidth={4} />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="w-px h-12 bg-slate-100 hidden md:block"></div>

                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Accent Color</h4>
                            <div className="flex gap-3">
                                {colorThemes.map((c) => (
                                    <button
                                        key={c.name}
                                        onClick={() => setAccentColor(c.value)}
                                        className={`w-8 h-8 rounded-full border-2 transition-all active:scale-90 ${accentColor === c.value ? 'border-slate-900 shadow-md ring-2 ring-slate-100 ring-offset-2' : 'border-transparent hover:scale-110'}`}
                                        style={{ backgroundColor: c.value }}
                                        title={c.name}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Download PDF Button */}
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-end">
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">ATS Score</span>
                                <span className={`text-xl font-black italic font-serif leading-none ${ats.score <= 40 ? 'text-rose-500' : ats.score <= 70 ? 'text-amber-500' : 'text-emerald-500'}`}>{ats.score}%</span>
                            </div>
                            <button
                                onClick={() => showToast("PDF export ready! Check your downloads.")}
                                className="flex items-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-[24px] text-[10px] font-black uppercase tracking-[0.15em] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200/50 hover:shadow-slate-300"
                            >
                                <Layout size={16} />
                                Download PDF
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    id="resume-content-wrapper"
                    style={{ '--accent': accentColor } as React.CSSProperties}
                    className={`w-full max-w-[800px] bg-white shadow-2xl rounded-sm text-slate-900 border border-slate-200 min-h-[1000px] mb-20 transition-all duration-700 ease-in-out
            ${template === 'Classic' ? 'p-16 space-y-12' : ''}
            ${template === 'Modern' ? 'p-0 flex flex-col' : ''}
            ${template === 'Minimal' ? 'p-16 space-y-8 font-light' : ''}
        `}>
                    {/* Layout Content Rendering */}
                    {template === 'Classic' && (
                        <>
                            <header className="space-y-4">
                                <h1 className="text-5xl font-black italic font-serif leading-none tracking-tight uppercase border-b-4 border-slate-900 pb-4">{data.personal.name || 'Your Full Name'}</h1>
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    {data.personal.location && <div className="flex items-center gap-1.5"><MapPin size={12} className="text-[var(--accent)]" /> {data.personal.location}</div>}
                                    {data.personal.email && <div className="flex items-center gap-1.5"><Mail size={12} className="text-[var(--accent)]" /> {data.personal.email}</div>}
                                    {data.personal.phone && <div className="flex items-center gap-1.5"><Phone size={12} className="text-[var(--accent)]" /> {data.personal.phone}</div>}
                                </div>
                            </header>

                            {(data.skills.technical.length > 0 || data.skills.soft.length > 0 || data.skills.tools.length > 0) && (
                                <section className="space-y-4">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--accent)] border-b border-slate-100 pb-2 italic font-serif">Core Expertise</h2>
                                    <div className="grid grid-cols-1 gap-6">
                                        {data.skills.technical.length > 0 && (
                                            <div className="space-y-2">
                                                <p className="text-[9px] font-black uppercase text-slate-400">Technical</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {data.skills.technical.map((s: string) => <span key={s} className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase rounded-md">{s}</span>)}
                                                </div>
                                            </div>
                                        )}
                                        <div className="grid grid-cols-2 gap-8">
                                            {data.skills.soft.length > 0 && (
                                                <div className="space-y-2">
                                                    <p className="text-[9px] font-black uppercase text-slate-400">Soft Skills</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {data.skills.soft.map((s: string) => <span key={s} className="text-[11px] font-bold text-slate-700 italic border-l-2 border-accent/20 pl-2">{s}</span>)}
                                                    </div>
                                                </div>
                                            )}
                                            {data.skills.tools.length > 0 && (
                                                <div className="space-y-2">
                                                    <p className="text-[9px] font-black uppercase text-slate-400">Tools</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {data.skills.tools.map((s: string) => <span key={s} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-tighter">{s}</span>)}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </section>
                            )}

                            {data.experience.some((e: any) => e.company) && (
                                <section className="space-y-8">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent border-b border-slate-100 pb-2 italic font-serif">Professional Path</h2>
                                    <div className="space-y-8">
                                        {data.experience.map((exp: any, i: number) => exp.company && (
                                            <div key={i} className="space-y-3">
                                                <div className="flex justify-between items-end">
                                                    <h3 className="text-2xl font-black italic font-serif leading-none tracking-tight">{exp.company}</h3>
                                                    <span className="text-[10px] font-black uppercase text-slate-400">{exp.period}</span>
                                                </div>
                                                <p className="text-xs font-black uppercase tracking-widest text-accent italic">{exp.role}</p>
                                                <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {data.projects.some((p: Project) => p.name) && (
                                <section className="space-y-8">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent border-b border-slate-100 pb-2 italic font-serif">Selected Projects</h2>
                                    <div className="grid grid-cols-1 gap-8">
                                        {data.projects.map((proj: Project, i: number) => proj.name && (
                                            <div key={i} className="space-y-3 p-6 bg-slate-50 border-l-4 border-slate-900 rounded-sm">
                                                <div className="flex justify-between items-center">
                                                    <h3 className="text-xl font-black italic font-serif leading-none">{proj.name}</h3>
                                                    <div className="flex gap-4">
                                                        {proj.githubUrl && <a href={proj.githubUrl} className="text-slate-400 hover:text-slate-900"><Github size={16} /></a>}
                                                        {proj.liveUrl && <a href={proj.liveUrl} className="text-slate-400 hover:text-slate-900"><ExternalLink size={16} /></a>}
                                                    </div>
                                                </div>
                                                <p className="text-sm font-medium italic text-slate-600">"{proj.description}"</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {proj.techStack.map((s: string) => <span key={s} className="text-[9px] font-black uppercase tracking-widest text-accent">{s}</span>)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {data.education.some((e: any) => e.school) && (
                                <section className="space-y-6">
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--accent)] border-b border-slate-100 pb-2 italic font-serif">Education</h2>
                                    <div className="space-y-4">
                                        {data.education.map((edu: any, i: number) => edu.school && (
                                            <div key={i} className="flex justify-between items-baseline">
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
                        <div className="flex flex-col h-full">
                            <div className="bg-slate-900 text-white p-12 space-y-6">
                                <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">{data.personal.name || 'Your Full Name'}</h1>
                                <div className="flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-accent">
                                    {data.personal.location && <div className="flex items-center gap-1.5"><MapPin size={12} /> {data.personal.location}</div>}
                                    {data.personal.email && <div className="flex items-center gap-1.5"><Mail size={12} /> {data.personal.email}</div>}
                                </div>
                            </div>
                            <div className="flex-1 p-12 flex gap-10">
                                <div className="flex-1 space-y-10">
                                    {data.experience.some((e: any) => e.company) && (
                                        <section className="space-y-6">
                                            <h2 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 italic">Experience</h2>
                                            <div className="space-y-8">
                                                {data.experience.map((exp: any, i: number) => exp.company && (
                                                    <div key={i} className="space-y-2">
                                                        <div className="flex justify-between items-baseline">
                                                            <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">{exp.company}</h3>
                                                            <span className="text-[10px] font-black text-slate-400">{exp.period}</span>
                                                        </div>
                                                        <p className="text-sm text-slate-600 leading-relaxed font-medium">{exp.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    )}
                                    {data.projects.some((p: Project) => p.name) && (
                                        <section className="space-y-6">
                                            <h2 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 italic">Projects</h2>
                                            <div className="space-y-6">
                                                {data.projects.map((proj: Project, i: number) => proj.name && (
                                                    <div key={i} className="space-y-2 group">
                                                        <div className="flex justify-between items-center text-slate-900">
                                                            <h3 className="text-sm font-black uppercase italic tracking-tighter">{proj.name}</h3>
                                                            <div className="flex gap-2">
                                                                {proj.githubUrl && <Github size={14} />}
                                                                {proj.liveUrl && <ExternalLink size={14} />}
                                                            </div>
                                                        </div>
                                                        <p className="text-xs text-slate-500 font-medium">{proj.description}</p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {proj.techStack.map((s: string) => <span key={s} className="px-2 py-0.5 bg-accent/10 text-accent text-[9px] font-black uppercase italic rounded-sm">{s}</span>)}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    )}
                                    {data.education.some((e: any) => e.school) && (
                                        <section className="space-y-6">
                                            <h2 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 italic">Education</h2>
                                            <div className="space-y-6">
                                                {data.education.map((edu: any, i: number) => edu.school && (
                                                    <div key={i} className="space-y-1">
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
                                <div className="w-64 bg-slate-50 p-8 space-y-10 border-l border-slate-100 -my-12 -mr-12">
                                    <section className="space-y-4">
                                        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-accent italic">Expertise</h2>
                                        <div className="space-y-6">
                                            {data.skills.technical.length > 0 && <div className="flex flex-wrap gap-2">{data.skills.technical.map((s: string) => <span key={s} className="text-[10px] font-black text-slate-900 uppercase tracking-tighter w-full border-b border-slate-200/50 pb-1">{s}</span>)}</div>}
                                            {data.skills.tools.length > 0 && <div className="flex flex-wrap gap-x-3 gap-y-1">{data.skills.tools.map((s: string) => <span key={s} className="text-[9px] font-bold text-slate-400 uppercase">{s}</span>)}</div>}
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </div>
                    )}

                    {template === 'Minimal' && (
                        <div className="space-y-12">
                            <header className="text-center space-y-6">
                                <h1 className="text-4xl font-black uppercase tracking-[0.5em] border-b border-slate-100 pb-8">{data.personal.name || 'Your Full Name'}</h1>
                                <div className="flex justify-center gap-8 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                    {data.personal.email && <span>{data.personal.email}</span>}
                                    {data.personal.phone && <span>{data.personal.phone}</span>}
                                </div>
                            </header>
                            <div className="space-y-12 pt-8 border-t border-slate-50">
                                <section className="grid grid-cols-1 gap-12">
                                    {data.experience.some((e: any) => e.company) && (
                                        <div className="space-y-8">
                                            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 text-center">Trajectory</h2>
                                            {data.experience.map((exp: any, i: number) => exp.company && (
                                                <div key={i} className="flex gap-12 items-start max-w-2xl mx-auto">
                                                    <div className="w-24 shrink-0 text-[10px] font-black uppercase text-slate-400 pt-1">{exp.period}</div>
                                                    <p className="text-xs text-slate-500 italic leading-relaxed font-medium">{exp.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {data.projects.some((p: Project) => p.name) && (
                                        <div className="space-y-8">
                                            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 text-center">Creations</h2>
                                            {data.projects.map((proj: Project, i: number) => proj.name && (
                                                <div key={i} className="text-center space-y-2 max-w-lg mx-auto">
                                                    <h3 className="text-xs font-black uppercase tracking-widest">{proj.name}</h3>
                                                    <p className="text-[11px] text-slate-400 font-medium italic">"{proj.description}"</p>
                                                    <div className="flex justify-center gap-x-4 gap-y-2 flex-wrap">
                                                        {proj.techStack.map((s: string) => <span key={s} className="text-[8px] font-black uppercase tracking-tighter text-slate-300">{s}</span>)}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {data.education.some((e: any) => e.school) && (
                                        <div className="space-y-8">
                                            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 text-center">Education</h2>
                                            {data.education.map((edu: any, i: number) => edu.school && (
                                                <div key={i} className="text-center">
                                                    <h3 className="text-xs font-black uppercase tracking-widest">{edu.school}</h3>
                                                    <p className="text-[11px] text-slate-400">{edu.degree} | {edu.year}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </section>
                            </div>
                        </div>
                    )}

                    <div className="pt-20 border-t border-slate-50 text-center space-y-4 mt-auto">
                        <div className="w-6 h-6 bg-slate-900 rounded-full mx-auto flex items-center justify-center text-[10px] font-black text-white font-serif italic">R</div>
                        <p className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-200 leading-none">Hardened Architecture // KodNest Core</p>
                    </div>
                </div>
            </div>

            {toast.show && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-8 py-4 rounded-[40px] shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-10 fade-in duration-300 z-[100] border-2 border-white/10 backdrop-blur-xl font-sans">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                        <CheckCircle2 size={16} strokeWidth={3} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">{toast.message}</span>
                </div>
            )}
        </div>
    );
};

