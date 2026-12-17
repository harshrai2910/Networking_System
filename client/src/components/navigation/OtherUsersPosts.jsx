import React, { useEffect, useState } from "react";
import { ProfileServices } from "../dashboard/profileService";
import { motion } from "motion/react";
import { getOthersPostFromServer } from "../../services/userPostLinkServices";
import { useParams } from "react-router-dom";
import { ShowAllPost } from "../dashboard/showAllPost";

const OtherUsersPosts = () => {
  const [OtherUserPost, setOtherUserPost] = useState([]);
  const { otherUserId } = useParams();

  useEffect(() => {
    try {
      getOthersPostFromServer({ id: otherUserId }).then((result) => {
        setOtherUserPost(result?.post);
      });
    } catch (err) {
      console.error(err);
      setOtherUserPost([]);
    }
  }, [otherUserId]);

  return (
    <div className="flex items-center justify-center mt-15">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-6xl grid grid-cols-1 md:grid-cols-4 md:gap-4"
      >
        <div className="hidden md:block md:col-span-1 sticky top-15 h-fit">
          <div className="border border-slate-200 rounded-lg p-6 shadow-sm bg-white mb-3">
            {OtherUserPost[0]?.UserId && (
              <ProfileServices userData={OtherUserPost[0].UserId} />
            )}
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="md:border md:border-slate-200 md:rounded-lg md:p-6 md:shadow-sm shadow-xs md:bg-white bg-transparent mb-3">
            {OtherUserPost[0]?.UserId && (
              <ShowAllPost
                userData={OtherUserPost[0].UserId}
                AllPosts={OtherUserPost}
                setAllPosts={setOtherUserPost}
              />
            )}
          </div>
        </div>
        <div className="hidden md:block md:col-span-1 sticky top-15 h-fit">
          <div className="border border-slate-200 rounded-lg p-6 shadow-sm bg-white mb-3">
            Pending...
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OtherUsersPosts;
