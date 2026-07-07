import { useState } from 'react';
import { Type, Image, LayoutTemplate, Share, Download, Settings2, CheckCircle2, FileText, Send, Trash2, ArrowUpRight } from 'lucide-react';

const TEMPLATES = [
  {
    id: 1,
    name: 'Product Launch',
    bgImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    overlayClass: 'bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent',
    layout: 'bottom-heavy',
    contextText: 'NEW ARRIVAL',
    headingText: 'Premium Wireless\\nHeadphones.',
    bodyText: 'Experience studio-quality sound with our latest noise-cancelling technology. Available now in Midnight Black.',
    actionText: 'SHOP NOW',
    extraTexts: []
  },
  {
    id: 2,
    name: 'Podcast Announcement',
    bgImage: 'https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?auto=format&fit=crop&w=1000&q=80',
    overlayClass: 'bg-indigo-900/80 mix-blend-multiply',
    layout: 'centered',
    contextText: 'EPISODE 42 • LIVE AT 8PM',
    headingText: 'The Future of\\nZero-Code AI.',
    bodyText: 'Join us as we discuss how artificial intelligence is democratizing software development for creators.',
    actionText: 'SET REMINDER',
    extraTexts: []
  },
  {
    id: 3,
    name: 'Flash Sale Promo',
    bgImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80',
    overlayClass: 'bg-rose-600/90 mix-blend-hard-light',
    layout: 'bold-split',
    contextText: 'END OF SEASON SALE',
    headingText: '50% OFF\\nEverything.',
    bodyText: 'Use code ZEROCODE at checkout. Offer ends in 24 hours. Exclusions apply.',
    actionText: 'CLAIM DISCOUNT',
    extraTexts: []
  },
  {
    id: 4,
    name: 'Inspirational Quote',
    bgImage: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1000&q=80',
    overlayClass: 'bg-black/40',
    layout: 'minimal-quote',
    contextText: 'DESIGN THINKING',
    headingText: '"Good design is\\nmaking something\\nintelligible and\\nmemorable."',
    bodyText: '— Dieter Rams',
    actionText: '@zerocode_app',
    extraTexts: []
  }
];

const Studio = () => {
  const [selectedTool, setSelectedTool] = useState('templates');
  const [activeTemplate, setActiveTemplate] = useState(TEMPLATES[0]);

  // Handle text changes for predefined fields
  const handleTextChange = (field, value) => {
    setActiveTemplate(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle extra text changes
  const handleExtraTextChange = (id, value) => {
    setActiveTemplate(prev => ({
      ...prev,
      extraTexts: prev.extraTexts.map(et => et.id === id ? { ...et, text: value } : et)
    }));
  };

  // Add new extra text
  const addExtraText = (type) => {
    const newText = {
      id: Date.now(),
      type,
      text: type === 'heading' ? 'Add a heading' : type === 'subheading' ? 'Add a subheading' : 'Add body text'
    };
    setActiveTemplate(prev => ({
      ...prev,
      extraTexts: [...(prev.extraTexts || []), newText]
    }));
  };

  // Remove extra text
  const removeExtraText = (id) => {
    setActiveTemplate(prev => ({
      ...prev,
      extraTexts: prev.extraTexts.filter(et => et.id !== id)
    }));
  };

  return (
    <div className="flex flex-col md:flex-row h-full bg-slate-900 overflow-hidden">
      {/* Studio Tools Sidebar */}
      <div className="w-full md:w-20 border-b md:border-b-0 md:border-r border-slate-700/50 flex flex-row md:flex-col justify-around md:justify-start items-center py-2 md:py-6 md:space-y-8 bg-slate-800/20 shrink-0">
        <ToolIcon icon={<LayoutTemplate size={24} />} name="templates" isActive={selectedTool === 'templates'} onClick={() => setSelectedTool('templates')} />
        <ToolIcon icon={<Type size={24} />} name="text" isActive={selectedTool === 'text'} onClick={() => setSelectedTool('text')} />
        <ToolIcon icon={<Image size={24} />} name="media" isActive={selectedTool === 'media'} onClick={() => setSelectedTool('media')} />
        <ToolIcon icon={<Settings2 size={24} />} name="settings" isActive={selectedTool === 'settings'} onClick={() => setSelectedTool('settings')} />
      </div>

      {/* Settings/Options Panel */}
      <div className="w-full md:w-72 h-48 md:h-auto bg-slate-800/40 border-b md:border-b-0 md:border-r border-slate-700/50 flex flex-col z-20 relative shrink-0">
        <div className="p-2 md:p-4 border-b border-slate-700/50 shrink-0">
          <h2 className="text-xs md:text-sm font-bold text-slate-300 uppercase tracking-wider">
            {selectedTool === 'templates' && 'Ready-To-Use Templates'}
            {selectedTool === 'text' && 'Typography'}
            {selectedTool === 'media' && 'Media & AI Backgrounds'}
            {selectedTool === 'settings' && 'Canvas Settings'}
          </h2>
        </div>
        
        <div className="p-2 md:p-4 flex-1 overflow-y-auto">
          {selectedTool === 'templates' && (
            <div className="space-y-4 flex flex-row md:flex-col space-x-4 md:space-x-0 overflow-x-auto md:overflow-hidden pb-2 md:pb-0">
              {TEMPLATES.map((tmpl) => (
                <div 
                  key={tmpl.id}
                  onClick={() => setActiveTemplate({...tmpl, extraTexts: tmpl.extraTexts || []})}
                  className={`min-w-[160px] md:min-w-0 w-full h-24 md:h-40 bg-slate-800 rounded-xl cursor-pointer transition-all relative overflow-hidden group shrink-0 ${activeTemplate.id === tmpl.id ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' : 'ring-1 ring-slate-700 hover:ring-slate-500'}`}
                >
                  <img src={tmpl.bgImage} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" alt={tmpl.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2 md:p-3">
                    <span className="text-white font-semibold text-xs md:text-sm">{tmpl.name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {selectedTool === 'text' && (
            <div className="space-y-2 md:space-y-4 text-slate-300 flex flex-row md:flex-col space-x-2 md:space-x-0 overflow-x-auto md:overflow-hidden">
              <button onClick={() => addExtraText('heading')} className="min-w-[140px] md:min-w-0 w-full p-2 md:p-3 text-left border border-slate-700 rounded-lg hover:bg-slate-700/50 transition-colors shrink-0">
                <span className="text-xl md:text-2xl font-bold text-white">Add heading</span>
              </button>
              <button onClick={() => addExtraText('subheading')} className="min-w-[140px] md:min-w-0 w-full p-2 md:p-3 text-left border border-slate-700 rounded-lg hover:bg-slate-700/50 transition-colors shrink-0">
                <span className="text-base md:text-lg font-semibold text-slate-200">Add subheading</span>
              </button>
              <button onClick={() => addExtraText('body')} className="min-w-[140px] md:min-w-0 w-full p-2 md:p-3 text-left border border-slate-700 rounded-lg hover:bg-slate-700/50 transition-colors shrink-0">
                <span className="text-xs md:text-sm text-slate-400">Add body text</span>
              </button>
            </div>
          )}
          {selectedTool === 'media' && (
             <div className="flex flex-col items-center justify-center h-24 md:h-48 border-2 border-dashed border-slate-700 rounded-xl text-slate-400 p-4 text-center cursor-pointer hover:border-blue-500 hover:text-blue-400 transition-colors">
               <Image size={24} className="mb-2" />
               <span className="text-xs md:text-sm">Upload Image</span>
             </div>
          )}
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
        {/* Top Navbar for Canvas */}
        <div className="h-14 border-b border-slate-700/50 bg-slate-800/40 px-2 md:px-4 flex items-center justify-between shrink-0">
          <div className="flex space-x-2">
            <span className="px-2 md:px-3 py-1 bg-slate-700 rounded text-[10px] md:text-xs text-slate-300 font-medium">1080x1080</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-3">
            <button className="hidden md:block p-2 text-slate-400 hover:text-white transition-colors"><Download size={18} /></button>
            <div className="hidden md:block h-6 w-px bg-slate-700 mx-1 md:mx-2"></div>
            <button className="flex items-center space-x-1 md:space-x-2 px-2 md:px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold shadow-lg shadow-blue-500/20 transition-all text-xs md:text-sm">
              <CheckCircle2 size={14} />
              <span className="hidden md:inline">Submit for Approval</span>
              <span className="md:hidden">Submit</span>
            </button>
            <button className="flex items-center space-x-1 md:space-x-2 px-2 md:px-4 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-lg font-semibold shadow-lg shadow-purple-500/20 transition-all text-xs md:text-sm">
              <Send size={14} />
              <span className="hidden md:inline">Publish</span>
              <span className="md:hidden">Pub</span>
            </button>
          </div>
        </div>

        {/* Canvas Background */}
        <div className="flex-1 overflow-auto bg-slate-900/90 p-4 md:p-8 flex items-center justify-center relative">
          <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          {/* The Canvas Frame */}
          <div className="w-[500px] h-[500px] bg-black rounded shadow-2xl shadow-black relative z-10 overflow-hidden ring-1 ring-slate-700/50 group">
            
            {/* Template Background Image */}
            <div className="absolute inset-0 z-0">
              <img src={activeTemplate.bgImage} className="w-full h-full object-cover" alt="Background" />
              <div className={`absolute inset-0 ${activeTemplate.overlayClass}`}></div>
            </div>

            {/* Template Layout Rendering */}
            <div className={`relative z-10 w-full h-full flex flex-col p-10 ${
              activeTemplate.layout === 'bottom-heavy' ? 'justify-end' :
              activeTemplate.layout === 'centered' ? 'justify-center items-center text-center' :
              activeTemplate.layout === 'bold-split' ? 'justify-center' :
              'justify-center'
            }`}>
              
              <input 
                type="text"
                value={activeTemplate.contextText}
                onChange={(e) => handleTextChange('contextText', e.target.value)}
                className={`w-full bg-transparent font-bold tracking-widest text-sm uppercase mb-4 focus:outline-none focus:ring-1 focus:ring-white/50 rounded px-1 -mx-1 ${
                  activeTemplate.layout === 'centered' ? 'text-center text-indigo-300' : 
                  activeTemplate.layout === 'bold-split' ? 'text-white' : 
                  'text-blue-400'
                }`}
                placeholder="CONTEXT LINE"
              />
              
              <textarea 
                value={activeTemplate.headingText.replace(/\\n/g, '\n')}
                onChange={(e) => handleTextChange('headingText', e.target.value.replace(/\n/g, '\\n'))}
                className={`w-full bg-transparent text-white font-black leading-tight tracking-tight focus:outline-none focus:ring-1 focus:ring-white/50 rounded px-1 -mx-1 resize-none ${
                  activeTemplate.layout === 'centered' ? 'text-5xl text-center mb-6' : 
                  activeTemplate.layout === 'minimal-quote' ? 'text-4xl italic font-serif leading-snug mb-6' :
                  activeTemplate.layout === 'bold-split' ? 'text-6xl uppercase mb-6' :
                  'text-5xl mb-4'
                }`}
                rows={activeTemplate.headingText.split('\\n').length || 2}
                placeholder="HEADING"
              />

              <div className={`flex w-full ${
                activeTemplate.layout === 'centered' ? 'flex-col items-center justify-center space-y-6' : 
                activeTemplate.layout === 'minimal-quote' ? 'justify-end' :
                'justify-between items-end'
              }`}>
                <textarea 
                  value={activeTemplate.bodyText}
                  onChange={(e) => handleTextChange('bodyText', e.target.value)}
                  className={`bg-transparent text-white/90 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-white/50 rounded px-1 -mx-1 resize-none h-16 ${
                    activeTemplate.layout === 'centered' ? 'text-center max-w-[350px]' : 
                    activeTemplate.layout === 'minimal-quote' ? 'text-right max-w-[200px] text-white/60' :
                    'max-w-[250px]'
                  }`}
                  placeholder="Body text goes here..."
                />

                {activeTemplate.layout !== 'minimal-quote' && (
                  <div className={`flex items-center space-x-1 px-4 py-2 ${
                    activeTemplate.layout === 'bold-split' ? 'bg-white text-black' : 
                    'bg-white/10 backdrop-blur-md border border-white/20 text-white'
                  } rounded-full font-bold text-xs uppercase cursor-text group-hover:scale-105 transition-transform`}>
                    <input 
                      type="text"
                      value={activeTemplate.actionText}
                      onChange={(e) => handleTextChange('actionText', e.target.value)}
                      className="bg-transparent focus:outline-none w-24 text-center"
                      placeholder="ACTION"
                    />
                    <ArrowUpRight size={14} />
                  </div>
                )}
              </div>

              {/* Extra Typography Layers Rendered over the canvas */}
              {activeTemplate.extraTexts && activeTemplate.extraTexts.length > 0 && (
                <div className="absolute inset-0 pointer-events-none p-10 flex flex-col justify-center items-center z-20">
                  {activeTemplate.extraTexts.map(et => (
                    <div key={et.id} className="relative group pointer-events-auto w-full mb-2">
                      <textarea
                        value={et.text}
                        onChange={(e) => handleExtraTextChange(et.id, e.target.value)}
                        className={`w-full bg-transparent text-white focus:outline-none focus:ring-1 focus:ring-white/50 rounded px-2 py-1 resize-none text-center ${
                          et.type === 'heading' ? 'text-4xl font-black drop-shadow-lg' :
                          et.type === 'subheading' ? 'text-2xl font-bold drop-shadow-md' : 'text-base font-medium drop-shadow'
                        }`}
                        rows="1"
                        placeholder="Type here..."
                      />
                      <button 
                        onClick={() => removeExtraText(et.id)}
                        className="absolute -right-2 top-1/2 -translate-y-1/2 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToolIcon = ({ icon, name, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-xl transition-all duration-200 group relative ${isActive ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'}`}
    title={name}
  >
    {isActive && (
      <div className="absolute -left-0.5 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
    )}
    {icon}
  </button>
);

export default Studio;
