import React from 'react';

interface PortalLayoutProps {
    title: string;
    children: React.ReactNode;
    gridCols?: string;
}

const PortalLayout: React.FC<PortalLayoutProps> = ({ title, children, gridCols = 'grid-cols-2 md:grid-cols-3' }) => {
    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans" style={{ background: 'radial-gradient(circle, rgba(17,45,78,1) 0%, rgba(9,21,38,1) 100%)' }}>
             <header className="py-6 bg-black/20 shadow-lg shadow-cyan-500/10">
                <div className="container mx-auto text-center px-4">
                    <h1 className="text-3xl font-bold tracking-wider uppercase">{title}</h1>
                </div>
            </header>
            <main className="container mx-auto px-4 py-12">
                <div className={`grid ${gridCols} gap-6 max-w-4xl mx-auto`}>
                    {children}
                </div>
            </main>
        </div>
    );
};

export default PortalLayout;
