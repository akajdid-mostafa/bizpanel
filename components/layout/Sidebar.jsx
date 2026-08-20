import { useRouter } from 'next/router';
import Link from 'next/link';
import { FiHome, FiUsers, FiBox, FiShoppingBag, FiClock, FiUser, FiLink, FiSpeaker, FiHelpCircle, FiLogOut, FiX, FiBriefcase, FiFileText, FiHexagon } from 'react-icons/fi';
import { useSidebar } from './SidebarContext';

const Sidebar = () => {
  const { isOpen, closeSidebar } = useSidebar();
  const router = useRouter();

  const isActive = (path) => router.pathname === path;


  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 xl:hidden"
          onClick={closeSidebar}
        />
      )}

      <div className={`fixed bg-[#1a1a1a] z-50 text-gray-400 transition-all duration-300
                      left-0 top-0 h-screen flex flex-col py-6 rounded-r-3xl
                      xl:w-20 xl:translate-x-0
                      ${isOpen ? 'w-20 translate-x-0' : 'w-20 -translate-x-full'}
                      `}>

        <div className="mb-5 flex justify-center relative">
          <div className="w-10 h-10 bg-[#c3f53c] rounded-xl flex items-center justify-center text-black">
            <FiHexagon size={24} fill="black" />
          </div>
        </div>

        <nav className="flex flex-1 gap-4 w-full items-center flex-col justify-start overflow-y-auto scrollbar-hide">
          <NavItem href="/dashboard" icon={<FiHome />} active={isActive('/dashboard')} />
          <NavItem href="/dashboard/transaction" icon={<FiFileText />} active={isActive('/dashboard/transaction')} />
          <NavItem href="/dashboard/products" icon={<FiBox />} active={isActive('/dashboard/products')} />
          <NavItem href="/dashboard/employees" icon={<FiBriefcase />} active={isActive('/dashboard/employees')} />
          <NavItem href="/dashboard/sales" icon={<FiShoppingBag />} active={isActive('/dashboard/sales')} />
          <NavItem href="/dashboard/history" icon={<FiClock />} active={isActive('/dashboard/history')} />
          <NavItem href="/dashboard/customers" icon={<FiUser />} active={isActive('/dashboard/customers')} />
          <NavItem href="/dashboard/integrations" icon={<FiLink />} active={isActive('/dashboard/integrations')} />
          <NavItem href="/dashboard/marketing" icon={<FiSpeaker />} active={isActive('/dashboard/marketing')} />
        </nav>

        <div className="mt-auto flex justify-center">
          <Link href="/" className="p-3 hover:text-white transition-colors cursor-pointer">
            <FiLogOut size={24} className="text-red-500" />
          </Link>
        </div>
      </div>
    </>
  );
};

const NavItem = ({ icon, active, className, href }) => (
  <Link href={href || '#'} className={`p-3 rounded-xl transition-all cursor-pointer ${active ? 'bg-[#c3f53c] text-black' : 'hover:bg-gray-800 hover:text-white'} ${className}`}>
    <span className="text-xl">{icon}</span>
  </Link>
);

export default Sidebar;
