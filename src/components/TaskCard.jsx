import { Clock, MessageSquare, Paperclip, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

const priorityColors = {
  high: 'bg-red-50 text-red-600 border-red-100',
  medium: 'bg-amber-50 text-amber-600 border-amber-100',
  low: 'bg-green-50 text-green-600 border-green-100',
};

export default function TaskCard({ task }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing mb-3"
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <h3 className="font-semibold text-gray-900 mb-1 leading-tight">{task.title}</h3>
      <p className="text-gray-500 text-xs line-clamp-2 mb-4 leading-relaxed">
        {task.description}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-auto">
        <div className="flex -space-x-2">
          {[1, 2].map((i) => (
            <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-bold overflow-hidden ring-1 ring-gray-100">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${(task.id || task._id || 'task') + i}`} alt="avatar" />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 text-gray-400">
          <div className="flex items-center gap-1 text-[10px]">
            <MessageSquare className="w-3 h-3" />
            <span>4</span>
          </div>
          <div className="flex items-center gap-1 text-[10px]">
            <Paperclip className="w-3 h-3" />
            <span>2</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-blue-600 font-medium">
            <Clock className="w-3 h-3" />
            <span>2d</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
