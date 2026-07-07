import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Activity, Users, Share2, TrendingUp, Filter } from 'lucide-react';

const Dashboard = () => {
  // Mock Data
  const weeklyData = [
    { name: 'Mon', engagement: 4000, reach: 2400 },
    { name: 'Tue', engagement: 3000, reach: 1398 },
    { name: 'Wed', engagement: 2000, reach: 9800 },
    { name: 'Thu', engagement: 2780, reach: 3908 },
    { name: 'Fri', engagement: 1890, reach: 4800 },
    { name: 'Sat', engagement: 2390, reach: 3800 },
    { name: 'Sun', engagement: 3490, reach: 4300 },
  ];

  return (
    <div className="p-4 md:p-8 h-full flex flex-col space-y-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Analytics Dashboard</h1>
          <p className="text-slate-400">Live metrics across all social channels.</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-colors">
          <Filter size={18} />
          <span>Last 7 Days</span>
        </button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Reach" value="2.4M" trend="+12.5%" icon={<Users className="text-blue-400" />} />
        <StatCard title="Engagement Rate" value="5.8%" trend="+1.2%" icon={<Activity className="text-purple-400" />} />
        <StatCard title="Posts Published" value="142" trend="+8" icon={<Share2 className="text-pink-400" />} />
        <StatCard title="Follower Growth" value="12K" trend="+4.3%" icon={<TrendingUp className="text-emerald-400" />} />
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        
        {/* Engagement Chart */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Engagement vs Reach</h3>
          <div className="flex-1 w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(51, 65, 85, 0.4)'}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Bar dataKey="reach" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="engagement" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Growth Trend */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Follower Growth Trend</h3>
          <div className="flex-1 w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="reach" stroke="#ec4899" strokeWidth={3} dot={{r: 4, fill: '#ec4899', strokeWidth: 0}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, icon }) => (
  <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5 relative overflow-hidden">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700/50">
        {icon}
      </div>
      <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
        {trend}
      </span>
    </div>
    <div>
      <h4 className="text-slate-400 text-sm font-medium mb-1">{title}</h4>
      <p className="text-3xl font-extrabold text-white">{value}</p>
    </div>
  </div>
);

export default Dashboard;
