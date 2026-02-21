
import React, { useState, useRef, useCallback } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import type { ResumeData, Template } from './types';
import { useReactToPrint } from 'react-to-print';
import { SparklesIcon } from './constants';

// Templates
import ClassicTemplate from './components/templates/ClassicTemplate';
import ModernTemplate from './components/templates/ModernTemplate';
import CompactTemplate from './components/templates/CompactTemplate';
import ExecutiveTemplate from './components/templates/ExecutiveTemplate';
import TechnicalTemplate from './components/templates/TechnicalTemplate';
import OnyxTemplate from './components/templates/OnyxTemplate';
import CoralTemplate from './components/templates/CoralTemplate';
import ChronologicalTemplate from './components/templates/ChronologicalTemplate';

const templates: Template[] = [
    { id: 'classic', name: 'Classic', component: ClassicTemplate },
    { id: 'modern', name: 'Modern', component: ModernTemplate },
    { id: 'onyx', name: 'Onyx', component: OnyxTemplate },
    { id: 'technical', name: 'Technical', component: TechnicalTemplate },
    { id: 'executive', name: 'Executive', component: ExecutiveTemplate },
    { id: 'coral', name: 'Coral', component: CoralTemplate },
    { id: 'chronological', name: 'Chronological', component: ChronologicalTemplate },
    { id: 'compact', name: 'Compact', component: CompactTemplate },
];

const initialData: ResumeData = {
    personal: { name: 'Your Name', email: 'your.email@example.com', phone: '123-456-7890', linkedin: 'linkedin.com/in/yourprofile', portfolio: 'yourportfolio.com' },
    summary: 'A brief professional summary about your skills, experience, and career goals. This section should be a concise pitch to the recruiter.',
    education: [
        { id: crypto.randomUUID(), institution: 'University of Example', degree: 'B.S. in Computer Science', startDate: 'Aug 2018', endDate: 'May 2022', gpa: '3.8' }
    ],
    experience: [
        { id: crypto.randomUUID(), company: 'Tech Solutions Inc.', role: 'Software Engineer', startDate: 'Jun 2022', endDate: 'Present', description: '- Developed and maintained web applications using React and Node.js.\n- Collaborated with cross-functional teams to deliver high-quality software.' }
    ],
    skills: [
        { id: crypto.randomUUID(), name: 'React', category: 'Technical' },
        { id: crypto.randomUUID(), name: 'TypeScript', category: 'Technical' },
        { id: crypto.randomUUID(), name: 'Teamwork', category: 'Soft' },
    ],
    projects: [
        { id: crypto.randomUUID(), name: 'Personal Portfolio Website', description: 'A responsive website to showcase my projects and skills.', link: 'yourportfolio.com' }
    ],
    certifications: [
        { id: crypto.randomUUID(), name: 'Certified Kubernetes Application Developer', issuer: 'The Linux Foundation', date: '2023' }
    ],
};


const App: React.FC = () => {
    const [data, setData] = useState<ResumeData>(initialData);
    const [selectedTemplate, setSelectedTemplate] = useState<Template>(templates[0]);
    const [error, setError] = useState<string | null>(null);
    const componentRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: `${data.personal.name || 'Resume'}-resume`,
    });

    const handleDataChange = useCallback(<T extends keyof ResumeData>(section: T, value: ResumeData[T]) => {
        setData(prevData => ({
            ...prevData,
            [section]: value
        }));
    }, []);

    const handleDownloadJson = () => {
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'resume-data.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col h-screen bg-slate-50 font-sans overflow-hidden">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0 z-20 shadow-sm relative">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                        <SparklesIcon className="w-5 h-5" />
                    </div>
                    <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">AI Resume Architect</span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleDownloadJson}
                        className="text-sm font-medium text-slate-500 hover:text-slate-800 px-3 py-2 rounded-md transition-colors"
                    >
                        Save JSON
                    </button>

                    <button
                        onClick={handlePrint}
                        className="btn-primary flex items-center gap-2 shadow-lg shadow-indigo-200 hover:shadow-indigo-300"
                    >
                        Download PDF
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex overflow-hidden relative">
                {/* Left Panel: Editor */}
                <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col border-r border-slate-200 bg-white relative z-10 shadow-lg">
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        <ResumeForm data={data} onDataChange={handleDataChange} />
                    </div>
                </div>

                {/* Right Panel: Preview */}
                <div className="hidden lg:flex flex-1 bg-slate-100/50 relative items-center justify-center p-8 overflow-hidden">
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-slate-200/60 z-10 flex items-center gap-3">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Template</span>
                        <div className="h-4 w-px bg-slate-300"></div>
                        <div className="flex items-center gap-2">
                            <select
                                value={selectedTemplate.id}
                                onChange={(e) => setSelectedTemplate(templates.find(t => t.id === e.target.value) || templates[0])}
                                className="bg-transparent text-sm font-medium text-indigo-900 outline-none cursor-pointer hover:opacity-80 transition-opacity"
                            >
                                {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="h-full w-full overflow-y-auto custom-scrollbar flex justify-center py-8 pb-32">
                        <div className="origin-top animate-in fade-in zoom-in-95 duration-500">
                            <div className="shadow-2xl shadow-indigo-900/10 rounded-sm overflow-hidden bg-white">
                                <div ref={componentRef}>
                                    <ResumePreview data={data} template={selectedTemplate.component} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {error && (
                <div className="fixed bottom-6 right-6 bg-red-50 text-red-700 px-5 py-4 rounded-xl shadow-lg border border-red-100 animate-in slide-in-from-bottom-4 flex items-center gap-3 z-50 max-w-md">
                    <div className="p-2 bg-red-100 rounded-full text-red-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold text-sm">Error</p>
                        <p className="text-sm font-medium opacity-90">{error}</p>
                    </div>
                    <button onClick={() => setError(null)} className="ml-auto hover:bg-red-100 p-1.5 rounded-lg transition-colors text-red-500 hover:text-red-700">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg>
                    </button>
                </div>
            )}
        </div>
    );
}

export default App;