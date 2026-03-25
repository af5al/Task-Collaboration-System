import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../store/slices/projectSlice';
import { fetchTasks } from '../store/slices/taskSlice';
import { 
  BarChart3, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FolderDot
} from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { projects } = useSelector((state) => state.projects);
  const { tasks } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  const stats = [
    { 
      label: 'Total Projects', 
      value: projects.length, 
      icon: FolderDot, 
      color: 'bg-blue-100 text-blue-600' 
    },
    { 
      label: 'Pending Tasks', 
      value: tasks.filter(t => t.status !== 'DONE').length, 
      icon: Clock, 
      color: 'bg-yellow-100 text-yellow-600' 
    },
    { 
      label: 'Completed Tasks', 
      value: tasks.filter(t => t.status === 'DONE').length, 
      icon: CheckCircle2, 
      color: 'bg-green-100 text-green-600' 
    },
    { 
      label: 'High Priority', 
      value: tasks.filter(t => t.priority === 'HIGH').length, 
      icon: AlertCircle, 
      color: 'bg-red-100 text-red-600' 
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome back, {user?.name}. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects Snippet */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
            <BarChart3 className="w-5 h-5 text-indigo-600" /> Recent Projects
          </h2>
          <div className="space-y-4">
            {projects.slice(0, 5).map((project) => (
              <div key={project._id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                <div>
                  <p className="font-medium text-gray-900">{project.name}</p>
                  <p className="text-xs text-gray-500">{project.members?.length || 0} members</p>
                </div>
                <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">Active</span>
              </div>
            ))}
            {projects.length === 0 && <p className="text-gray-400 text-sm text-center py-4">No projects yet.</p>}
          </div>
        </div>

        {/* Recent Tasks Snippet */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
            <CheckSquare className="w-5 h-5 text-indigo-600" /> My Recent Tasks
          </h2>
          <div className="space-y-4">
            {tasks.slice(0, 5).map((task) => (
              <div key={task._id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                <div>
                  <p className="font-medium text-gray-900">{task.title}</p>
                  <p className="text-xs text-gray-500">{task.projectId?.name || 'No Project'}</p>
                </div>
                <div className="text-right">
                   <p className={`text-xs font-bold px-2 py-1 rounded ${
                    task.priority === 'HIGH' ? 'text-red-600 bg-red-50' : 
                    task.priority === 'MEDIUM' ? 'text-yellow-600 bg-yellow-50' : 
                    'text-green-600 bg-green-50'
                  }`}>
                    {task.priority}
                  </p>
                </div>
              </div>
            ))}
            {tasks.length === 0 && <p className="text-gray-400 text-sm text-center py-4">No tasks assigned yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal icon for the title
const CheckSquare = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>
);

export default Dashboard;
