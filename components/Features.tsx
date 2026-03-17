// components/Features.tsx
export default function Features() {
  return (
    <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8" data-purpose="feature-grid">
      <div className="p-6 text-center">
        <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </div>
        <h3 className="font-bold text-slate-800 mb-2">Match Score</h3>
        <p className="text-sm text-slate-500 leading-relaxed">Get a percentage score based on how well your resume matches the target job.</p>
      </div>

      <div className="p-6 text-center">
        <div className="bg-green-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 text-green-600">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </div>
        <h3 className="font-bold text-slate-800 mb-2">Keyword Insights</h3>
        <p className="text-sm text-slate-500 leading-relaxed">Identify exactly which hard and soft skills are missing from your application.</p>
      </div>

      <div className="p-6 text-center">
        <div className="bg-amber-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 text-amber-600">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </div>
        <h3 className="font-bold text-slate-800 mb-2">Formatting Check</h3>
        <p className="text-sm text-slate-500 leading-relaxed">Ensure your file is readable by major ATS systems like Workday, Taleo, and Lever.</p>
      </div>
    </section>
  );
}