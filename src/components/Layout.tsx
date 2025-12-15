// src/components/Layout.tsx
import { Outlet } from 'react-router-dom';
import Header from './Header';
import CategoryNav from './CategoryNav';

const Layout = () => {
  return (
    <div className="relative min-h-screen bg-custom">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-900 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#334155_1px,transparent_1px)]"></div>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex flex-1">
          <CategoryNav />
          <main className="flex-1 p-4 md:p-8 lg:p-12">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;