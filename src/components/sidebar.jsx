"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Users, Menu, Bell, LogOut, LayoutDashboard, Star, X, MessageCircle, User } from "lucide-react";
import toast from "react-hot-toast";

export default function Sidebar({ className }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeModule, setActiveModule] = useState("");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Update active module based on the current URL path
  useEffect(() => {
    if (pathname?.includes("/admin/dashboard")) {
      setActiveModule("dashboard");
    } else if (pathname?.includes("/admin/message")) {
      setActiveModule("owner-management");
    } else if (pathname?.includes("/admin/notification")) {
      setActiveModule("notification");
    } else if (pathname?.includes("/admin/review")) {
      setActiveModule("review");
    } else if (pathname?.includes("/admin/tenant")) {
      setActiveModule("tenant");
    } else if (pathname?.includes("/admin/owner")) {
      setActiveModule("owner");
    } else if (pathname?.includes("/admin/propertyManagement")) {
      setActiveModule("propertyManagement");
    } else if (pathname?.includes("/admin/wallet")) {
      setActiveModule("wallet");
    }
  }, [pathname]);

  const getModuleClasses = (moduleName) => {
    const baseClasses = `w-full flex items-center justify-start p-2 rounded-lg ${collapsed ? "px-2" : "px-4"
      }`;

    if (activeModule === moduleName) {
      return `${baseClasses} bg-white text-[#4355E7]`;
    } else {
      return `${baseClasses} text-white hover:bg-blue-600`;
    }
  };

  const handleLogoutClick = () => {
    setShowLogoutPopup(true);
  };

  const handleLogoutConfirm = () => {
    // Remove user tokens from localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('token');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userDetail');

    // Close the popup
    setShowLogoutPopup(false);
    toast.success('Log out successfuly!')
    // Navigate to the home page
    router.push('/');
  };

  const handleLogoutCancel = () => {
    setShowLogoutPopup(false);
  };

  return (
    <>
      <div
        className={`fixed left-0 top-0 flex h-screen flex-col justify-between bg-[#4355E7] text-white transition-all duration-300 ${collapsed ? "w-[70px]" : "w-[240px]"
          } ${className}`}
      >
        <div>
          {/* Logo */}
          <div className="flex items-center px-4 py-6">
            <div className="flex items-center">
              {!collapsed && <span className="ml-2 text-xl font-bold"><img src="/ml.png" alt="hl" /></span>}
            </div>
            <button
              className="ml-auto text-white hover:bg-blue-700 p-2 rounded-lg"
              onClick={() => setCollapsed(!collapsed)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="mt-6 px-2">
            <div className="space-y-1">
              <Link href="/admin/dashboard">
                <button
                  className={getModuleClasses("dashboard")}
                >
                  <LayoutDashboard className={`h-5 w-5 ${activeModule === "dashboard" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Dashboard</span>}
                </button>
              </Link>
              <Link href="/admin/message">
                <button
                  className={getModuleClasses("owner-management")}
                >
                  <MessageCircle className={`h-5 w-5 ${activeModule === "owner-management" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Message</span>}
                </button>
              </Link>

              <Link href="/admin/notification">
                <button
                  className={getModuleClasses("notification")}
                >
                  <Bell className={`h-5 w-5 ${activeModule === "notification" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Notification</span>}
                </button>
              </Link>

              <Link href="/admin/review">
                <button
                  className={getModuleClasses("review")}
                >
                  <Star className={`h-5 w-5 ${activeModule === "review" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Review</span>}
                </button>
              </Link>

              <Link href="/admin/tenant">
                <button
                  className={getModuleClasses("tenant")}
                >
                  <User className={`h-5 w-5 ${activeModule === "tenant" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Tenant</span>}
                </button>
              </Link>

              <Link href="/admin/owner">
                <button
                  className={getModuleClasses("owner")}
                >
                  <User className={`h-5 w-5 ${activeModule === "owner" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Property Owner</span>}
                </button>
              </Link>

              <Link href="/admin/propertyManagement">
                <button
                  className={getModuleClasses("propertyManagement")}
                >
                  <User className={`h-5 w-5 ${activeModule === "propertyManagement" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Property Management</span>}
                </button>
              </Link>

              <Link href="/admin/wallet">
                <button
                  className={getModuleClasses("wallet")}
                >
                  <User className={`h-5 w-5 ${activeModule === "wallet" ? "text-[#4355E7]" : ""}`} />
                  {!collapsed && <span className="ml-2">Wallet</span>}
                </button>
              </Link>
            </div>
          </nav>
        </div>

        {/* Logout button */}
        <div className="mb-8 px-4">
          <button
            onClick={handleLogoutClick}
            className="w-full flex items-center justify-start text-white hover:bg-blue-600 p-2 rounded-lg"
          >
            <LogOut className="h-5 w-5" />
            {!collapsed && <span className="ml-2">Log out</span>}
          </button>
        </div>
      </div>

      {/* Logout Confirmation Popup */}
      {showLogoutPopup && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-72 max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Log out Confirmation</h3>
              <button
                onClick={handleLogoutCancel}
                className="text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-5">
              <p className="text-sm text-gray-500">Are you sure you want to log out?</p>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleLogoutCancel}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-medium rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleLogoutConfirm}
                className="px-4 py-2 bg-[#4355E7] hover:bg-blue-700 text-white text-sm font-medium rounded-md"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}