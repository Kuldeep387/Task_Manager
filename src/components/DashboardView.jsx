import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, Clock, CheckCircle2, ChevronRight, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TaskBoard from './TaskBoard';

export default function DashboardView() {
  const [tasks, setTasks] = useState([]);
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/tasks', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (!data.error) setTasks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [token]);

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Dashboard Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">
            <span>Projects</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-blue-600">Company Redesign 2024</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Main Dashboard</h1>
          <p className="text-gray-500 mt-1">Hello, {user?.name.split(' ')[0]}! Manage your team's productivity.</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-blue-600 rounded-lg text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
            New Project
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Tasks', value: tasks.length.toString(), icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length.toString(), icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Team Velocity', value: '86%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Active Members', value: '18', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all group"
          >
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
            </div>
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content: Task Board */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Recent Activity</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-600"></div>
              <span className="text-sm font-medium text-gray-600 italic">Weekly Sprint #42</span>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <TaskBoard tasks={tasks.slice(0, 5)} />
        )}
      </section>
    </div>
  );
}
