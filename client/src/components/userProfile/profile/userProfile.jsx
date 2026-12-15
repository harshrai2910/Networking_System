import { HiPencil } from "react-icons/hi2";
import { useState } from "react";
import { EditProfile } from "./EditProfile";
import { ReduceContent } from "./ReduceContent";
import Settings from "../Settings";

export const UserProfile = ({ userData, setUserData, handleLogout }) => {
  const [profileEdit, showProfileEdit] = useState(false);
  const [SidebarOpen, setSidebarOpen] = useState(false);

  if (!userData || Object.keys(userData).length === 0) return null;

  const firstCapital = (clgName = "") => {
    return clgName
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getInitial = () => {
    if (userData.username) return userData.username.charAt(0).toUpperCase();
    return "U";
  };

  const displayName = [userData.firstName, userData.lastName]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div className="relative">
        <button
          onClick={() => showProfileEdit(true)}
          aria-label="Edit profile"
          className="absolute right-10 top-0 flex border-none p-2 items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-200 active:scale-95"
        >
          <HiPencil className="text-xl" />
        </button>
        <button
          to="setting"
          onClick={() => setSidebarOpen(true)}
          className="absolute right-0 top-0 flex border-none p-2 items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-200 active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-settings preview-icon"
          >
            <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          {/* Profile Info */}
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">
            {/* Avatar */}
            <div className="shrink-0">
              {userData.profile ? (
                <img
                  src={userData.profile}
                  alt={`${displayName || userData.username}'s profile`}
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-gray-100 sm:h-20 sm:w-20"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-2xl font-bold text-white ring-2 ring-blue-100 sm:h-20 sm:w-20 sm:text-3xl">
                  {getInitial()}
                </div>
              )}
            </div>
            {/* Name */}
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-gray-900 sm:text-2xl">
                {displayName || `@${userData.username}`}
              </h2>
              <p className="mt-0.5 truncate text-sm text-gray-500 sm:text-base">
                @{userData.username}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-300 my-3 sm:my-3"></div>

      {/* Details Section (Renders conditionally) */}
      <div className="space-y-2">
        {userData.headline && (
          <h1 className="text-[15px] sm:text-[17px] font-bold text-gray-900">
            {userData.headline}
          </h1>
        )}

        {userData.about && (
          <p className="text-[13px] sm:text-[15px] font-medium text-gray-700">
            <ReduceContent content={userData.about} />
          </p>
        )}

        {/* Badges: Render tabhi honge jab content available ho */}
        {(userData.course || userData.gradYear) && (
          <div className="flex flex-wrap gap-2 my-3 text-xs sm:text-sm font-semibold">
            {userData.course && (
              <span className="px-3 py-1 bg-blue-600 text-white rounded-2xl">
                {userData.course.toUpperCase()}
              </span>
            )}
            {userData.gradYear && (
              <span className="px-3 py-1 bg-blue-600 text-white rounded-2xl">
                {userData.gradYear}
              </span>
            )}
          </div>
        )}

        <div>
          {userData.clgName && (
            <p className="text-xs sm:text-sm font-bold text-gray-800">
              College:
              <span className="font-normal text-gray-600">
                {firstCapital(userData.clgName)}
              </span>
            </p>
          )}

          {userData.email && (
            <p className="text-xs sm:text-sm text-blue-600 font-medium">
              {userData.email}
            </p>
          )}
        </div>
      </div>

      {profileEdit && (
        <EditProfile
          showProfileEdit={showProfileEdit}
          profileEdit={profileEdit}
          userData={userData}
          setUserData={setUserData}
        />
      )}

      <Settings
        SidebarOpen={SidebarOpen}
        onClose={() => setSidebarOpen(false)}
        handleLogout={handleLogout}
      />
    </>
  );
};
