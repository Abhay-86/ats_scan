// components/Hero.tsx
export default function Hero() {
  return (
    <header className="pt-12 pb-8 px-4" data-purpose="hero-header">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
          Beat the Robot. <span className="text-blue-600">Get the Interview.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8">
          Optimize your resume against specific job descriptions using our advanced ATS analysis. Instantly find missing keywords and formatting issues.
        </p>

        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full text-blue-700 font-medium text-sm">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
          Instant Analysis — No Account Needed
        </div>
      </div>
    </header>
  );
}