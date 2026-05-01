import { Plus, MoreHorizontal } from 'lucide-react';
import TaskCard from './TaskCard';

function Column({ title, count, tasks, status }) {
  return (
    <div className="flex-1 min-w-[300px] bg-gray-50/50 rounded-2xl p-4 flex flex-col h-full ring-1 ring-gray-100">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-gray-900">{title}</h2>
          <span className="bg-white border border-gray-200 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            {count}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-white rounded-lg transition-all">
            <Plus className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <div className="h-24 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-sm">
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
}

export default function TaskBoard({ tasks }) {
  const todoTasks = tasks.filter((t) => t.status === 'todo');
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress');
  const completedTasks = tasks.filter((t) => t.status === 'completed');

  return (
    <div className="flex gap-6 h-[calc(100vh-18rem)] overflow-x-auto pb-4 custom-scrollbar">
      <Column title="To Do" count={todoTasks.length} tasks={todoTasks} status="todo" />
      <Column title="In Progress" count={inProgressTasks.length} tasks={inProgressTasks} status="in-progress" />
      <Column title="Completed" count={completedTasks.length} tasks={completedTasks} status="completed" />
    </div>
  );
}
