import { Link, NavLink } from "react-router-dom";
import { GoHomeFill } from "react-icons/go";
import { CgSearch } from "react-icons/cg";
import { FaImages, FaUserFriends } from "react-icons/fa";
import { IoCreate, IoClose, IoLogOutOutline } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import { Search } from "./search";
import { useEffect, useState } from "react";
import { postSearchFromServer } from "../../services/searchLinkServices";
import profileImg from "../../images/ProfileImg.png";

// Used by both the desktop top bar and the mobile bottom bar
const NAV_ITEMS = [
  { to: "/feed", label: "Feed", Icon: GoHomeFill },
  { to: "/profile/myNetwork", label: "My Network", Icon: FaUserFriends },
  { to: "/profile/create-post", label: "Create Post", Icon: IoCreate },
  { to: "/profile/post", label: "Posts", Icon: FaImages },
];

export const Navbar = ({
  isLogin,
  handleLogout,
  userData,
  setSearchResultData,
}) => {
  const [typer, setTyper] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const avatar = userData?.profile || profileImg;
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleSignOut = (event) => {
    if (!window.confirm("Are you sure you want to sign out?")) {
      event.preventDefault(); // stops the Link from navigating to "/"
      return;
    }
    handleLogout(true);
    closeSidebar();
  };

  useEffect(() => {
    if (!typer.trim()) {
      setSearchData([]);
      return;
    }

    const timer = setTimeout(async () => {
      const res = await postSearchFromServer({ search: typer });
      setSearchData(res.searchResult);
    }, 500);

    return () => clearTimeout(timer);
  }, [typer]);

  return (
    <>
      {/* Top bar */}
      <nav className="fixed top-0 left-0 w-full border-b border-slate-300 bg-white px-4 sm:px-6 lg:px-10 py-2 sm:py-1 z-50 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 md:gap-4">
          {!isLogin && (
            <Link to="/">
              <div className="font-medium text-lg md:text-xl md:font-bold">
                Connect<span className="text-blue-500">SD</span>
              </div>
            </Link>
          )}

          {isLogin && (
            <div className="relative w-full max-w-xs sm:max-w-md lg:max-w-lg">
              <div className="flex items-center border border-slate-300 rounded-lg bg-slate-100 overflow-hidden">
                <span className="px-3 text-gray-500">
                  <CgSearch />
                </span>
                <input
                  type="text"
                  value={typer}
                  onChange={(e) => setTyper(e.target.value)}
                  placeholder="Search..."
                  className="w-full h-9 sm:h-10 bg-white outline-none px-2 text-sm"
                />
              </div>
              <div className="absolute top-12 left-0 w-full z-50">
                <Search
                  searchData={searchData}
                  setSearchResultData={setSearchResultData}
                  onSelect={() => setSearchData([])}
                  userData={userData}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-4 lg:gap-8 ml-auto">
            {isLogin ? (
              <>
                <div className="hidden lg:flex items-center gap-6">
                  {NAV_ITEMS.map(({ to, label, Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className={({ isActive }) =>
                        `flex flex-col items-center text-xs font-medium hover:text-black ${
                          isActive ? "text-blue-600" : "text-gray-700"
                        }`
                      }
                    >
                      <Icon className="text-lg" />
                      <span>{label}</span>
                    </NavLink>
                  ))}
                </div>

                {/* Desktop: "Me" opens the sidebar */}
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="hidden lg:flex flex-col items-center"
                >
                  <img
                    src={avatar}
                    alt="Profile"
                    className="h-6 w-6 rounded-full object-cover border border-slate-200"
                  />
                  <div className="flex items-center mt-0.5">
                    <span className="text-xs text-gray-600 font-medium">
                      Me
                    </span>
                    <IoMdArrowDropdown className="text-xs text-gray-600" />
                  </div>
                </button>

                {/* Mobile: sign out sits in the top bar */}
                <Link
                  to="/"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  className="lg:hidden p-2 text-2xl text-gray-600"
                >
                  <IoLogOutOutline />
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-3 md:gap-10">
                <Link
                  to="/login"
                  className="text-gray-600 text-sm hover:text-blue-600 font-medium border-2 border-blue-100 hover:border-blue-300 transition px-2 sm:px-4 py-1.5 rounded-md"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-2 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile bottom bar */}
      {isLogin && (
        <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-300 z-40 pb-[env(safe-area-inset-bottom)]">
          <div className="flex items-center justify-around h-14">
            {NAV_ITEMS.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                aria-label={label}
                className={({ isActive }) =>
                  `flex flex-1 h-full items-center justify-center text-2xl ${
                    isActive ? "text-gray-900" : "text-gray-500"
                  }`
                }
              >
                <Icon />
              </NavLink>
            ))}

            <NavLink
              to="/profile"
              end
              aria-label="Profile"
              className="flex flex-1 h-full items-center justify-center"
            >
              {({ isActive }) => (
                <img
                  src={avatar}
                  alt=""
                  className={`h-7 w-7 rounded-full object-cover border-2 ${
                    isActive ? "border-blue-600" : "border-transparent"
                  }`}
                />
              )}
            </NavLink>
          </div>
        </nav>
      )}

      {/* Desktop sidebar */}
      {isLogin && (
        <div className="hidden lg:block">
          {isSidebarOpen && (
            <div
              onClick={closeSidebar}
              className="fixed inset-0 bg-black/40 z-50"
            />
          )}

          <div
            className={`fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${
              isSidebarOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <Link
                to="/profile"
                onClick={closeSidebar}
                className="flex items-center gap-3"
              >
                <img
                  src={avatar}
                  alt="Profile"
                  className="h-10 w-10 rounded-full object-cover border border-slate-300"
                />
                <div className="flex flex-col">
                  <span className="font-bold text-gray-800 text-sm">
                    {userData?.firstName ?? userData?.username}
                  </span>
                  <span className="text-xs text-blue-600 hover:underline">
                    View Profile
                  </span>
                </div>
              </Link>
              <button
                onClick={closeSidebar}
                aria-label="Close menu"
                className="text-2xl text-gray-500 hover:text-gray-800 p-1 hover:bg-slate-200 rounded-md"
              >
                <IoClose />
              </button>
            </div>

            <Link
              to="/"
              onClick={handleSignOut}
              className="block px-6 py-3 text-sm text-red-600 hover:bg-red-50 font-medium"
            >
              Sign Out
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
