import { Link, NavLink, useLocation } from "react-router-dom";
import { GoHomeFill } from "react-icons/go";
import { CgSearch } from "react-icons/cg";
import { FaImages, FaUserFriends } from "react-icons/fa";
import { IoCreate } from "react-icons/io5";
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

export const Navbar = ({ isLogin, userData, setSearchResultData }) => {
  const [typer, setTyper] = useState("");
  const [searchData, setSearchData] = useState([]);
  const { pathname } = useLocation();

  const avatar = userData?.profile || profileImg;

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
      <nav
        className={`${pathname === "/profile" ? "hidden lg:block" : ""} fixed top-0 left-0 w-full border-b border-slate-300 bg-white px-4 sm:px-6 lg:px-10 py-2 sm:py-1 z-50 shadow-xs`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between md:gap-4">
          {!isLogin && (
            <Link to="/">
              <div className="font-medium text-lg md:text-xl md:font-bold">
                Connect<span className="text-blue-500">SD</span>
              </div>
            </Link>
          )}

          {isLogin && (
            <div className="relative w-full sm:max-w-md">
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

                {/* Desktop: "Me" opens the profile page */}
                <NavLink
                  to="/profile"
                  end
                  className={({ isActive }) =>
                    `flex flex-col items-center text-xs font-medium hover:text-black ${
                      isActive ? "text-blue-600" : "text-gray-700"
                    }`
                  }
                >
                  <img
                    src={avatar}
                    alt=""
                    className="h-6 w-6 rounded-full object-cover border border-slate-200"
                  />
                  <span className="mt-0.5">Me</span>
                </NavLink>
              </div>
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
        <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-indigo-50 border-t border-slate-300 z-40 pb-[env(safe-area-inset-bottom)]">
          <div className="flex items-center justify-around h-14">
            {NAV_ITEMS.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                aria-label={label}
                className="flex flex-1 h-full items-center justify-center text-gray-700 text-xl"
              >
                {({ isActive }) => (
                  <span
                    className={`px-4 py-1.5 rounded-lg ${
                      isActive ? "bg-gray-300 text-black" : "border-transparent"
                    }`}
                  >
                    <Icon />
                  </span>
                )}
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
    </>
  );
};
