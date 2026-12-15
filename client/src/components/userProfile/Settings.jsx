import React, { useEffect } from "react";
import { HiXMark, HiArrowRightOnRectangle } from "react-icons/hi2";

const Settings = ({ SidebarOpen, onClose, handleLogout }) => {
  useEffect(() => {
    if (!SidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // runs when the sidebar closes or the component unmounts
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [SidebarOpen]);

  const handleSignOut = (event) => {
    if (!window.confirm("Are you sure you want to sign out?")) {
      event.preventDefault(); // stops the Link from navigating to "/"
      return;
    }

    handleLogout();
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 ${SidebarOpen ? "visible" : "invisible"} transition-all duration-300`}
      >
        <div
          onClick={onClose}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            SidebarOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute right-0 top-0 h-full w-72 max-w-[80%] bg-white p-4 shadow-xl transition-transform duration-300 ${
            SidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-lg font-bold">Settings</h2>
            <button
              onClick={onClose}
              aria-label="Close settings"
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <HiXMark className="text-xl" />
            </button>
          </div>

          <button
            onClick={(e) => handleSignOut(e)}
            className="mt-3 flex w-full items-center gap-3 rounded-lg p-3 text-red-600 hover:bg-red-50"
          >
            <HiArrowRightOnRectangle className="text-xl" />
            Logout
          </button>
        </aside>
      </div>
    </>
  );
};

export default Settings;
