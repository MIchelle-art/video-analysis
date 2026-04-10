import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { PlaySquare, User, Search, Menu, FileText } from 'lucide-react';

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation Bar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo & Brand */}
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-semir rounded-md flex items-center justify-center">
                  <PlaySquare className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-xl text-gray-900 tracking-tight">爆款视频分析</span>
              </Link>
              
              <nav className="hidden md:flex items-center space-x-4">
                <Link to="/" className="text-gray-600 hover:text-semir px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  视频库
                </Link>
                <Link to="/reports" className="flex items-center text-gray-600 hover:text-semir px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  <FileText className="w-4 h-4 mr-1" />
                  分析报告
                </Link>
              </nav>
            </div>

            {/* Global Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:bg-white focus:ring-1 focus:ring-semir focus:border-semir sm:text-sm transition-colors"
                  placeholder="搜索视频标题、关键词或抖音ID..."
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-semir transition-colors p-2 rounded-full hover:bg-orange-50">
                <User className="h-5 w-5" />
              </button>
              <button className="md:hidden text-gray-500 hover:text-semir p-2">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} 森马服饰短视频分析平台. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
