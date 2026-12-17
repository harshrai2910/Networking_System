import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { BsLinkedin } from "react-icons/bs";
import { FaArrowRight, FaGithub, FaTwitter } from "react-icons/fa6";
import { Link, Navigate, useParams, useNavigate } from "react-router-dom";
import { getSearchResultFromServer } from "../../services/searchLinkServices";
import ProfileImg from "../../images/ProfileImg.png";
import {
  getNetworkStatusFromServer,
  postfollowRequestFromServer,
  withdrawRequestFromServer,
} from "../../services/networkLinkServices";

export const UserSearchProfile = ({
  searchResultData,
  setSearchResultData,
}) => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [relationship, setRelationship] = useState("Connect");

  useEffect(() => {
    getSearchResultFromServer(userId).then((result) => {
      setSearchResultData(result);
    });
    getNetworkStatusFromServer({ id: userId }).then((data) => {
      setRelationship(data.relationship);
    });
  }, []);

  const handleFollow = async (receiverId) => {
    if (relationship === "Pending") {
      const status = confirm("Want to remove the connection");
      if (status) {
        const response = await withdrawRequestFromServer(receiverId);
        if (response.success) {
          setRelationship("Connect");
        } else {
          alert("Something went wrong! try later");
        }
      }
      console.log(status);
    } else if (relationship === "Connected") {
      navigate("/profile/myNetwork?tab=connections");
    } else {
      postfollowRequestFromServer({ receiverId }).then((d) => {
        setRelationship("Pending");
      });
    }
  };

  const Links = [
    {
      link: searchResultData?.links?.github,
      name: "Github.com",
      icon: <FaGithub />,
    },
    {
      link: searchResultData?.links?.linkedin,
      name: "Linkedin.com",
      icon: <BsLinkedin />,
    },
    {
      link: searchResultData?.links?.twitter,
      name: "Twitter.com",
      icon: <FaTwitter />,
    },
  ];

  return (
    <>
      <div className="flex items-center justify-center md:px-3 sm:px-6 lg:px-8 mt-15 mb-3 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-6xl grid grid-cols-1 md:grid-cols-18 md:gap-3"
        >
          <div className="md:col-span-13">
            <div className="border border-slate-300 md:rounded-lg p-4 sm:p-5 md:shadow-sm bg-white md:mb-3 mb-2">
              <div className="flex justify-between gap-3 md:gap-0 flex-col md:flex-row">
                <div className="flex items-center gap-6">
                  <div>
                    <img
                      src={
                        searchResultData?.profile
                          ? `${searchResultData?.profile}`
                          : ProfileImg
                      }
                      alt="profile"
                      className="h-16 w-16 sm:h-24 sm:w-24 rounded-full object-cover shadow-lg"
                    />
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold">
                      {searchResultData?.firstName} {searchResultData?.lastName}
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base">
                      @{searchResultData?.username}
                    </p>
                  </div>
                </div>
                <div className="h-full flex justify-center items-center">
                  {relationship === "Respond" ? (
                    <Link
                      to="/profile/myNetwork?tab=received"
                      className="border px-5 py-1 w-full rounded-sm cursor-pointer bg-blue-500 text-white"
                    >
                      Respond
                    </Link>
                  ) : (
                    <button
                      className={`border px-5 py-1 w-full rounded-sm cursor-pointer
                      ${relationship === "Pending" ? "bg-blue-100 text-blue-500 border-none" : "bg-blue-500 text-white"}`}
                      onClick={() => handleFollow(searchResultData._id)}
                    >
                      {relationship}
                    </button>
                  )}
                </div>
              </div>
              <div className="border-t border-slate-300 my-4 "></div>
              <div className="space-y-2">
                <h1 className="text-[15px] sm:text-[17px] font-bold text-gray-900">
                  {searchResultData?.headline}
                </h1>
                <p className="text-[13px] sm:text-[15px] font-medium text-gray-700 line-clamp-3">
                  {searchResultData?.about}
                </p>
                {/* {searchResultData?.course?.toUpperCase() || */}
                {/* (searchResultData?.gradYear && ( */}
                <div className="flex flex-wrap gap-2 my-3 text-xs sm:text-sm font-semibold">
                  <div className="px-3 py-1 bg-blue-600 text-white rounded-2xl">
                    {searchResultData?.course?.toUpperCase()}
                  </div>
                  <div className="px-3 py-1 bg-blue-600 text-white rounded-2xl">
                    {searchResultData?.gradYear}
                  </div>
                </div>
                {/* )) */}
                {/* } */}
                <div>
                  {searchResultData?.clgName && (
                    <p className="text-xs sm:text-sm font-bold text-gray-800">
                      College:{" "}
                      <span className="font-normal text-gray-600">
                        {searchResultData?.clgName}
                      </span>
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-blue-600 font-medium">
                    {searchResultData?.email}
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-slate-300 md:rounded-lg p-4 sm:p-6 shadow-sm bg-white md:mb-3 mb-2">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-xl font-semibold text-gray-900">Skills</h1>
              </div>
              <div className="space-y-0">
                {searchResultData.skills?.map((skill, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between py-3 text-sm font-medium text-gray-800 ${
                      index !== searchResultData.skills.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    }`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-300 md:rounded-lg p-4 sm:p-6 shadow-sm bg-white md:mb-3 mb-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-lg font-medium">Activity</h1>

                <div className="flex items-center justify-center border-t border-slate-300 mt-2 font-medium">
                  <Link
                    to={`/profile/post/${searchResultData._id}`}
                    className="flex items-center justify-center gap-2 cursor-pointer text-slate-700 px-20 py-2"
                  >
                    Show all posts
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>

            <div className="border border-slate-300 md:rounded-lg p-4 sm:p-6 shadow-sm bg-white md:mb-3 mb-2">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-lg font-medium">Achievements</h1>
              </div>

              {/* {searchResultData.achievements?.length !== 0 && (
                <p className="text-[13px] sm:text-[15px] font-medium text-gray-600 pt-2">
                  No achievements provided
                </p>
              )} */}

              <p className="text-[13px] sm:text-[15px] font-medium text-gray-700 line-clamp-4">
                {searchResultData?.achievements}
              </p>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="w-full border md:rounded-lg p-4 -z-50 border-slate-300 shadow-sm bg-white mb-2 md:mb-3 relative">
              <h1 className="text-lg font-medium">Language Known</h1>
              {searchResultData.language?.length === 0 && (
                <p className="text-[13px] sm:text-[15px] font-medium text-gray-600 pt-2">
                  No language provided
                </p>
              )}
              <div className="divide-y divide-gray-200">
                {searchResultData.language?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 text-sm font-medium text-gray-800"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="border md:rounded-lg p-4 border-slate-300 shadow-sm bg-white mb-3">
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-medium">Contact</h1>
              </div>
              <div className="divide-y divide-gray-200">
                {Links.map((link, unique) => (
                  <div
                    key={unique}
                    className="flex items-center justify-between py-2 text-sm font-medium text-gray-800 border-gray-200"
                  >
                    <a
                      href={link.link || "#"}
                      className="text-xs text-blue-700"
                    >
                      {(link.link && link.name) || "Not provided"}
                    </a>
                    <a
                      href={link.link}
                      className="p-2 border rounded-2xl text-gray-800 border-gray-800 text-md hover:text-white hover:bg-gray-800 transition-colors shadow-sm"
                    >
                      {link.icon}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};
