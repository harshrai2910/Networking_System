import { GoShieldCheck } from "react-icons/go";
import { LuDot } from "react-icons/lu";
import { HiDotsHorizontal } from "react-icons/hi";
import { FaRegCommentDots } from "react-icons/fa";
import { RiSendPlaneFill } from "react-icons/ri";
import { useEffect, useState } from "react";
import { BiSolidLike } from "react-icons/bi";
import profileImg from "../../../images/ProfileImg.png";
import { Sm_loader } from "../../Sm_Loader";

import {
  deletePostFromServer,
  getPostFromServer,
} from "../../../services/userPostLinkServices";
import { PostContent } from "../../dashboard/PostContent";
import FetchLoader from "../../FetchLoader";

export const ShowPost = ({ userData, posts, setPost, fetchloader }) => {
  const [activePost, setActivePost] = useState(null);
  const [loader, setLoader] = useState(false);

  const handleDeletePost = async (delId) => {
    setLoader(true);

    try {
      const result = await deletePostFromServer({ delId });

      if (result.success) {
        setPost((prev) => prev.filter((post) => post._id !== delId));
        setActivePost(null);
        console.log(posts);
      } else {
        alert("Got error while deleting the post");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoader(false);
    }
  };

  return (
    <>
      <div className="flex flex-col md:gap-4 gap-2">
        <h1 className="font-medium text-xl hidden md:block">All Activity</h1>

        {fetchloader && <FetchLoader />}

        {posts?.length === 0 && !fetchloader && (
          <div>
            <h1 className="font-medium text-sm text-gray-500">
              No post created Yet
            </h1>
          </div>
        )}
        {posts?.map((post) => (
          <div
            key={post._id}
            className="flex flex-col gap-2 sm:border border-y border-slate-300 sm:rounded-lg sm:shadow-xs bg-white"
          >
            <div className="flex gap-2 items-center py-4 px-2">
              <div className="flex justify-between">
                <img
                  src={userData.profile || profileImg}
                  alt="Profile"
                  className="h-10 w-10 sm:h-15 sm:w-15 rounded-full object-cover shadow-sm"
                />
              </div>
              <div className="w-full">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-1">
                    <h1 className="text-lg font-medium">
                      {userData.firstName} {userData.lastName}
                    </h1>

                    <GoShieldCheck />

                    <p className="flex items-end text-xs text-gray-500">
                      <LuDot /> You
                    </p>
                  </div>
                  <div className="relative">
                    <button
                      onClick={() =>
                        setActivePost(activePost === post._id ? null : post._id)
                      }
                      className="px-3 py-1 cursor-pointer"
                    >
                      <HiDotsHorizontal />
                    </button>
                    {activePost === post._id && (
                      <div className="absolute top-6 right-0 p-1 w-30 bg-white flex flex-col gap-1 border border-slate-300 shadow-lg rounded-lg">
                        <button
                          disabled={loader}
                          onClick={() => handleDeletePost(post._id)}
                          className="border-none hover:bg-slate-100 py-3 w-full transition-all cursor-pointer"
                        >
                          {loader ? <Sm_loader /> : "Delete"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 line-clamp-1">
                    {userData.headline}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-2 text-sm">
              <PostContent content={post.content} />
            </div>

            <div>
              <img src={`${post.postImage}`} alt="" className="w-full " />
            </div>

            <div className="flex items-center justify-around py-2">
              <div className="flex items-center gap-2 cursor-pointer">
                <button>
                  <BiSolidLike className="transform scale-x-[-1]" />
                </button>
                Like
              </div>
              <div className="flex items-center gap-2 cursor-pointer">
                <button>
                  <FaRegCommentDots />
                </button>
                Comment
              </div>
              <div className="flex items-center gap-2 cursor-pointer">
                <button>
                  <RiSendPlaneFill />
                </button>
                Send
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
