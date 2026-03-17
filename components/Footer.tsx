// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12" data-purpose="site-footer">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="bg-slate-200 p-1.5 rounded text-slate-600">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <span className="text-lg font-bold text-slate-400">ATSScanPro</span>
        </div>
        <p className="text-slate-400 text-sm">© 2024 ATS Scan Pro. All rights reserved. Your data is processed securely and never stored.</p>
        <div className="flex justify-center gap-6 mt-6">
          <a className="text-slate-400 hover:text-slate-600 text-sm" href="#">Privacy Policy</a>
          <a className="text-slate-400 hover:text-slate-600 text-sm" href="#">Terms of Service</a>
          <a className="text-slate-400 hover:text-slate-600 text-sm" href="#">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}