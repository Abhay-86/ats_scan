// components/Scanner.tsx
'use client';
import { useState, useRef, useEffect } from 'react';

export default function Scanner() {
  const [fileName, setFileName] = useState('');
  const [pasteVisible, setPasteVisible] = useState(false);
  const [jobDesc, setJobDesc] = useState('');
  const dropRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      el.classList.add('drop-zone-active');
    };

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      el.classList.remove('drop-zone-active');
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      el.classList.remove('drop-zone-active');
      const dt = e.dataTransfer;
      const files = dt?.files;
      if (files && files.length > 0) {
        setFileName(files[0].name);
      }
    };

    el.addEventListener('dragenter', handleDragOver);
    el.addEventListener('dragover', handleDragOver);
    el.addEventListener('dragleave', handleDragLeave);
    el.addEventListener('drop', handleDrop);

    return () => {
      el.removeEventListener('dragenter', handleDragOver);
      el.removeEventListener('dragover', handleDragOver);
      el.removeEventListener('dragleave', handleDragLeave);
      el.removeEventListener('drop', handleDrop);
    };
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 pb-20" data-purpose="scanner-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

        {/* Resume Upload Section */}
        <section className="flex flex-col h-full" data-purpose="resume-input">
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 md:p-8 flex flex-col h-full border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">1</div>
              <h2 className="text-xl font-bold text-slate-800">Your Resume</h2>
            </div>

            <div ref={dropRef} id="resume-drop-zone" className="flex-grow border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-8 transition-all hover:border-blue-400 group cursor-pointer bg-slate-50/50" onClick={() => document.getElementById('resume-upload')?.click()}>
              <input accept=".pdf,.docx" className="hidden" id="resume-upload" type="file" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
              <div className="bg-white p-4 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <p className="text-slate-700 font-semibold text-center">{fileName ? (<span className="text-blue-600 font-bold">Selected:</span>) : 'Click to upload or drag & drop' } {fileName}</p>
              <p className="text-slate-400 text-sm mt-2">Support for PDF, DOCX (Max 5MB)</p>
            </div>

            <div className="mt-6">
              <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1" onClick={() => setPasteVisible(v => !v)}>
                Or paste resume text
              </button>
              <textarea id="resume-text-area" className={`${pasteVisible ? '' : 'hidden'} mt-4 w-full h-40 rounded-lg border-slate-200 focus:ring-blue-500 focus:border-blue-500 text-sm`} placeholder="Paste your resume content here..."></textarea>
            </div>
          </div>
        </section>

        {/* Job Description Section */}
        <section className="flex flex-col h-full" data-purpose="job-description-input">
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 md:p-8 flex flex-col h-full border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">2</div>
              <h2 className="text-xl font-bold text-slate-800">Job Description</h2>
            </div>
            <div className="flex-grow flex flex-col">
              <label className="sr-only" htmlFor="job-desc">Paste the job description</label>
              <textarea id="job-desc" value={jobDesc} onChange={(e) => setJobDesc(e.target.value)} className="flex-grow w-full rounded-xl border-slate-200 focus:ring-indigo-500 focus:border-indigo-500 p-4 text-sm resize-none min-h-[200px]" placeholder="Paste the full job description here to compare with your resume..."></textarea>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-slate-400">Include requirements, skills, and qualifications for better results.</p>
                <button className="text-xs font-medium text-slate-400 hover:text-slate-600" onClick={() => setJobDesc('')}>Clear</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12 text-center" data-purpose="scan-action">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-12 rounded-full text-xl shadow-lg shadow-blue-200 transform transition-all active:scale-95 inline-flex items-center gap-3">
          <span>Scan Resume Now</span>
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </button>
        <p className="mt-4 text-slate-500 text-sm italic">Analysis typically takes less than 10 seconds.</p>
      </div>
    </main>
  );
}