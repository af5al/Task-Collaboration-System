import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut, Menu } from 'lucide-react';

const Layout = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <nav className="w-full md:w-64 bg-white border-b md:border-r border-gray-200 shadow-sm flex-shrink-0">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
            <CheckSquare className="w-6 h-6" /> TaskCollab
          </h1>
        </div>
        <div className="p-4">
          <ul className="space-y-2">
            <li>
              <Link to="/" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg">
                <LayoutDashboard className="w-5 h-5" /> Dashboard
              </Link>
            </li>
            {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
              <li>
                <Link to="/projects" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg">
                  <FolderKanban className="w-5 h-5" /> Projects
                </Link>
              </li>
            )}
            <li>
              <Link to="/tasks" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg">
                <CheckSquare className="w-5 h-5" /> Tasks
              </Link>
            </li>
          </ul>
        </div>
        <div className="mt-auto p-4 border-t border-gray-200 hidden md:block absolute bottom-0 w-64">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <p className="font-medium text-gray-900">{user?.name}</p>
              <p className="text-gray-500 text-xs">{user?.role}</p>
            </div>
            <button onClick={handleLogout} className="p-2 text-gray-500 hover:text-red-600 rounded-lg hover:bg-red-50">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="md:hidden flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-sm">
           <div className="text-sm">
              <p className="font-medium text-gray-900">{user?.name}</p>
              <p className="text-gray-500 text-xs">{user?.role}</p>
            </div>
            <button onClick={handleLogout} className="text-gray-500 hover:text-red-600">
              <LogOut className="w-5 h-5" />
            </button>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
