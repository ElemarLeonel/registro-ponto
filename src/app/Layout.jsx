import React, { useState } from "react";
import { LogOut, User, ChevronDown, Settings } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { usePermissions } from "../hooks/usePermissions";
// import { UserProfileModal } from "../components/UserProfileModal";
import { Sidebar, SidebarProvider } from "../components/ui/Sidebar";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  const { user, userProfile, signOut } = useAuth();
  const { isAdmin } = usePermissions();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
//   const [showProfileModal, setShowProfileModal] = useState(false);
  // const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        {/* <Sidebar
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          showAdminSection={isAdmin()}
        /> */}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="px-6 py-4">
              <div className="flex justify-end items-center">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                      className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                    >
                      <User className="w-5 h-5 text-gray-500" />
                      <div className="text-right">
                        <div className="text-xs text-gray-500">
                          {isAdmin() && (
                            <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                              Admin
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          {userProfile?.full_name ||
                            user?.user_metadata?.full_name ||
                            user?.email}
                        </div>
                      </div>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </button>

                    {/* Dropdown Menu */}
                    {showProfileDropdown && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                        <div className="py-1">
                          <button
                            onClick={() => {
                              // setShowProfileModal(true);
                              setShowProfileDropdown(false);
                            }}
                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            <Settings className="w-4 h-4" />
                            <span>Editar Perfil</span>
                          </button>
                          <hr className="my-1" />
                          <button
                            onClick={handleSignOut}
                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Sair</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Click outside to close dropdown */}
          {showProfileDropdown && (
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowProfileDropdown(false)}
            />
          )}

          {/* User Profile Modal */}
          {/* {showProfileModal && (
            <UserProfileModal
              isOpen={showProfileModal}
              onClose={() => setShowProfileModal(false)}
            />
          )} */}

          {/* Main Content */}
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};
