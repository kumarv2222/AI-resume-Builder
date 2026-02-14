import React from 'react';
import { Outlet } from 'react-router-dom';
import { TopNav } from '../components/TopNav';

export const MainLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-surface flex flex-col">
            <TopNav />
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
};
