import "./App.css";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Navbar } from "./components/navigation/navbar";
import { Signup } from "./components/authentication/signup";
import { Login } from "./components/authentication/login";
import { Profile } from "./components/userProfile/profile/profile";
import {
  authStatus,
  loginFromServer,
  logoutFromServer,
} from "./services/authLinkServices";
import { useEffect, useRef, useState } from "react";
import { Loader } from "./components/loader";
import { userDataFromServer } from "./services/userLinkServices";
import { Dashboard } from "./components/dashboard/dashboard";
import { CreatePost } from "./components/userProfile/PostCreate/CreatePost";
import { Post } from "./components/userProfile/showPost/Post";
import { MyNetwork } from "./components/userProfile/userNetwork/MyNetwork";
import { UserSearchProfile } from "./components/navigation/showUsersProfile";
import { LandingPage } from "./components/landing/LandingPage";
import { ProfileViewers } from "./components/userProfile/profile/ProfileViewers";
import { getProfileAnalytics } from "./services/userPostLinkServices";
import { NotFound } from "./components/NotFound";
import OtherUsersPosts from "./components/navigation/OtherUsersPosts";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({});
  const [loginErr, setLoginErr] = useState("");
  const [posts, setPost] = useState([]);
  const popupRef = useRef();
  const [searchResultData, setSearchResultData] = useState({});
  const [profileAnalytics, setProfileAnalytics] = useState({});

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    authStatus()
      .then((res) => {
        setIsLogin(res.isLoggedIn);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleLoginData = async (data) => {
    const result = await loginFromServer(data);
    setIsLogin(result.isLoggedIn);
    setLoginErr(result);
    if (result.isLoggedIn) {
      navigate("/profile");
    }
  };

  const handleLogout = async () => {
    const result = await logoutFromServer();
    if (result) {
      setIsLogin(false);
      navigate("/login");
    }
  };

  useEffect(() => {
    if (isLogin) {
      userDataFromServer().then((data) => {
        setUserData(data);
      });
    }
  }, [isLogin]);

  useEffect(() => {
    getProfileAnalytics().then((data) => {
      setProfileAnalytics(data);
    });
  }, [location.pathname]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Navbar
            isLogin={isLogin}
            userData={userData}
            popupRef={popupRef}
            setSearchResultData={setSearchResultData}
          />

          <Routes>
            <Route path="/" element={<LandingPage isLogin={isLogin} />} />
            {isLogin ? (
              <>
                <Route
                  path="/feed"
                  element={
                    <Dashboard
                      userData={userData}
                      profileAnalytics={profileAnalytics}
                    />
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <Profile
                      userData={userData}
                      setUserData={setUserData}
                      posts={posts}
                      profileAnalytics={profileAnalytics}
                      handleLogout={handleLogout}
                    />
                  }
                />

                <Route path="/profile/myNetwork" element={<MyNetwork />} />

                <Route
                  path="/profile/create-post"
                  element={<CreatePost setPost={setPost} userData={userData} />}
                />
                <Route
                  path="/profile/post"
                  element={
                    <Post
                      userData={userData}
                      posts={posts}
                      setPost={setPost}
                      profileAnalytics={profileAnalytics}
                    />
                  }
                />

                <Route
                  path="/profile/post/:otherUserId"
                  element={<OtherUsersPosts />}
                />

                <Route
                  path="/profile/:userId"
                  element={
                    <UserSearchProfile
                      searchResultData={searchResultData}
                      setSearchResultData={setSearchResultData}
                    />
                  }
                />

                <Route
                  path="/analytics/profile-views"
                  element={<ProfileViewers userData={userData} />}
                />
              </>
            ) : (
              <>
                <Route
                  path="/login"
                  element={
                    <Login
                      handleLoginData={handleLoginData}
                      loginErr={loginErr}
                    />
                  }
                />
                <Route path="/signup" element={<Signup />} />
              </>
            )}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </>
      )}
    </>
  );
}

export default App;
