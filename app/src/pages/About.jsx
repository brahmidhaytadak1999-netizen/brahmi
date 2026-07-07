import { Link as LinkIcon, Mail } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-white mb-4">About the Founder</h1>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
      </div>

      <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center relative overflow-hidden">
        
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

        {/* Profile Image Placeholder */}
        <div className="w-48 h-48 rounded-full bg-slate-700 border-4 border-slate-800 shadow-2xl flex-shrink-0 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 z-10 mix-blend-overlay"></div>
          {/* Replace with actual image later */}
          <div className="w-full h-full bg-slate-600 flex items-center justify-center text-slate-400">
             <span className="text-xs text-center px-4">Profile Image</span>
          </div>
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left z-10">
          <div>
            <h2 className="text-3xl font-bold text-white">Brahmi Dhaytadak</h2>
            <p className="text-blue-400 font-semibold tracking-wide text-sm uppercase mt-1">Founder & CEO</p>
          </div>

          <p className="text-slate-300 leading-relaxed">
            I am passionate about breaking down the technical barriers between complex design processes and strategic business execution. 
            This zero-code platform was created to empower businesses to move fast, design beautifully, and publish instantly without the friction of traditional creative workflows.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 pt-4">
            <a 
              href="https://www.linkedin.com/in/brahmi-dhaytadak-355396168/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-lg font-medium transition-colors shadow-lg shadow-[#0A66C2]/20"
            >
              <LinkIcon size={18} />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
