import { ArrowRight, Sparkles, Layout as LayoutIcon, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-full p-8 flex flex-col justify-center items-center relative">
      {/* Hero Section */}
      <div className="max-w-4xl w-full text-center space-y-8 z-10">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4 animate-fade-in-up">
          <Sparkles size={16} />
          <span className="text-sm font-semibold tracking-wide">ZERO-CODE PLATFORM</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
          Design beautifully, <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            publish instantly.
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          The all-in-one social media graphic design studio. AI-powered templates, multi-tier approvals, and seamless omnichannel publishing without writing a single line of code.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/studio" 
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/40 flex items-center space-x-2 group"
          >
            <span>Open Studio</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/dashboard" 
            className="px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 backdrop-blur-md border border-slate-700 text-slate-200 font-bold rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            View Analytics
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-5xl w-full mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 z-10">
        <FeatureCard 
          icon={<LayoutIcon className="text-blue-400" size={24} />}
          title="Drag & Drop Interface"
          description="Customize layouts, textures, and typography intuitively."
        />
        <FeatureCard 
          icon={<Sparkles className="text-purple-400" size={24} />}
          title="AI-Powered Context"
          description="Auto-generate SEO/GEO optimized hashtags and ad copy."
        />
        <FeatureCard 
          icon={<Zap className="text-pink-400" size={24} />}
          title="Omnichannel Publish"
          description="Deploy directly to Meta, X, TikTok, and Pinterest."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 group">
    <div className="w-12 h-12 rounded-xl bg-slate-900/80 flex items-center justify-center mb-4 border border-slate-700/50 group-hover:border-slate-600/50 transition-colors">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-100 mb-2">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </div>
);

export default Home;
