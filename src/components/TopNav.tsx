import React from 'react';
import { NavLink } from 'react-router-dom';

export const TopNav: React.FC = () => {
    return (
        <nav className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-50 print:hidden">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-serif text-lg font-black italic">R</div>
                <span className="font-serif font-black text-slate-900 tracking-tight text-lg">AI Resume Builder</span>
            </div>

            <div className="flex items-center gap-8">
                <NavLink
                    to="/builder"
                    className={({ isActive }) =>
                        `text-[10px] font-black uppercase tracking-[0.2em] transition-all ${isActive ? 'text-accent border-b-2 border-accent pb-1' : 'text-slate-400 hover:text-slate-600'
                        }`
                    }
                >
                    Builder
                </NavLink>
                <NavLink
                    to="/preview"
                    className={({ isActive }) =>
                        `text-[10px] font-black uppercase tracking-[0.2em] transition-all ${isActive ? 'text-accent border-b-2 border-accent pb-1' : 'text-slate-400 hover:text-slate-600'
                        }`
                    }
                >
                    Preview
                </NavLink>
                <NavLink
                    to="/proof"
                    className={({ isActive }) =>
                        `text-[10px] font-black uppercase tracking-[0.2em] transition-all ${isActive ? 'text-accent border-b-2 border-accent pb-1' : 'text-slate-400 hover:text-slate-600'
                        }`
                    }
                >
                    Proof
                </NavLink>
            </div>

            <div className="flex items-center gap-4">
                <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                    Save Project
                </button>
            </div>
        </nav>
    );
};
