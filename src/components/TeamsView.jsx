import React from 'react';
import { Users, Mail, Phone, MoreVertical, Plus } from 'lucide-react';
import { motion } from 'motion/react';

const teamMembers = [
  { id: 1, name: 'John Doe', role: 'Project Manager', email: 'john@example.com', avatar: 'JD' },
  { id: 2, name: 'Jane Smith', role: 'Lead Developer', email: 'jane@example.com', avatar: 'JS' },
  { id: 3, name: 'Bob Johnson', role: 'Designer', email: 'bob@example.com', avatar: 'BJ' },
  { id: 4, name: 'Alice Wong', role: 'QA Engineer', email: 'alice@example.com', avatar: 'AW' },
];

export default function TeamsView() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Team Members</h1>
          <p className="text-gray-500 mt-1">Manage your team and their roles within the project.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2 bg-blue-600 rounded-lg text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
          <Plus className="w-4 h-4" />
          Invite User
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold border border-blue-100">
                {member.avatar}
              </div>
              <button className="text-gray-400 hover:text-gray-600 p-1">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-bold text-gray-900 text-lg mb-1">{member.name}</h3>
            <p className="text-blue-600 text-sm font-medium mb-4">{member.role}</p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-500 text-sm">
                <Mail className="w-4 h-4" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 000-0000</span>
              </div>
            </div>

            <button className="w-full mt-6 py-2 border border-gray-200 text-gray-600 text-sm font-bold rounded-xl group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
              View Profile
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
