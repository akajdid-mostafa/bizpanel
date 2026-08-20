import { useState, useEffect, useRef } from 'react';

import { FiBell, FiSettings, FiChevronDown, FiSearch, FiUser, FiLogOut, FiHelpCircle, FiMenu } from 'react-icons/fi';
import Link from 'next/link';
import { useSidebar } from './SidebarContext';

const Navbar = ({ title }) => {
  const { toggleSidebar } = useSidebar();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);

  const notifications = [
    { id: 1, text: "New order received from John Doe", time: "2 min ago", unread: true },
    { id: 2, text: "Payment successful for Order #1234", time: "1 hour ago", unread: true },
    { id: 3, text: "Your weekly report is ready", time: "5 hours ago", unread: true },
    { id: 4, text: "New product added to inventory", time: "1 day ago", unread: false },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);



  return (
    <div className="flex flex-col min-[640px]:flex-row justify-between items-center mb-6 xl:mb-8 gap-4">
      <div className="flex justify-between items-center w-full xl:w-auto min-[640px]:order-1 order-2">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="hidden min-[640px]:block xl:hidden text-gray-900">
            <FiMenu size={24} />
          </button>
          <h1 className="text-xl xl:text-3xl font-bold text-gray-900">{title}</h1>
        </div>
        <div className="flex items-center gap-2 xl:hidden">
        </div>
      </div>

      <div className="flex items-center gap-2 min-[640px]:order-2 order-1 w-full xl:w-[40%] justify-between sm:justify-end">
        <button onClick={toggleSidebar} className="block min-[640px]:hidden text-gray-900 justify-start">
          <FiMenu size={24} />
        </button>
        <div className="flex items-center gap-2 xl:gap-4  sm:w-full xl:w-auto justify-between xl:justify-end max-[480px]:w-[80%] lg:w-[70%]">

          <div className="relative flex-1 xl:flex-none mr-2 xl:mr-4">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-[#c3f53c] w-full xl:w-64 text-gray-900"
            />
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          <div className="flex items-center gap-2 xl:gap-4">
            <div className="relative" ref={notificationRef}>
              <button
                className="p-2 bg-white rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 relative cursor-pointer"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <FiBell />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>

              <div className={`absolute -right-[3rem] min-[425px]:right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 py-2 transition-all duration-300 origin-top-right z-50 ${isNotificationOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-900">Notifications</h3>
                  <span className="text-xs text-[#c3f53c] bg-black px-2 py-0.5 rounded-full">3 New</span>
                </div>

                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0">
                      <div className="flex gap-3">
                        <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${notif.unread ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                        <div>
                          <p className="text-sm text-gray-800 font-medium line-clamp-2">{notif.text}</p>
                          <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-4 py-2 border-t border-gray-50 mt-1">
                  <Link href="/dashboard/notifications" className="block w-full py-2 text-sm font-medium text-center text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors">
                    View All Notifications
                  </Link>
                </div>
              </div>
            </div>


            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200 cursor-pointer"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden">
                  <img src="https://i.pravatar.cc/100?img=12" className="w-full h-full object-cover" alt="Profile" />
                </div>
                <FiChevronDown className={`text-gray-400 transition-transform duration-300 hidden xl:block ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </div>

              <div className={`absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 transition-all duration-300 origin-top-right z-50 ${isDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                <div className="px-4 py-2 border-b border-gray-50 mb-1">
                  <p className="text-sm font-bold text-gray-900">Thomas Anree</p>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
                <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors">
                  <FiUser size={16} /> Profile
                </Link>
                <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors">
                  <FiSettings size={16} /> Settings
                </Link>
                <Link href="/dashboard/help" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors">
                  <FiHelpCircle size={16} /> Help Center
                </Link>
                <div className="h-px bg-gray-100 my-1"></div>
                <Link href="/" className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors text-left cursor-pointer">
                  <FiLogOut size={16} /> Logout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
