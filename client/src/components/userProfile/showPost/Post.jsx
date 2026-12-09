import { motion } from "motion/react";
import { ProfileServices } from "../../dashboard/profileService";
import { ShowPost } from "./ShowPost";
import { useEffect } from "react";
import { getPostFromServer } from "../../../services/userPostLinkServices";
import { Analytics } from "../../dashboard/Analytics";
import { useParams } from "react-router-dom";

export const Post = ({ userData, posts, setPost, profileAnalytics }) => {
  useEffect(() => {
    try {
      getPostFromServer({ userId: userData._id }).then((result) => {
        setPost(result?.post);
      });
    } catch (err) {
      console.log(err);
      setPost([]);
    }
  }, []);

  return (
    <>
      <div className="flex items-center justify-center mt-15">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-6xl grid grid-cols-1 md:grid-cols-4 md:gap-4"
        >
          <div className="hidden md:block md:col-span-1 sticky top-15 h-fit">
            <div className="border border-slate-200 rounded-lg p-6 shadow-sm bg-white mb-3">
              <ProfileServices userData={userData} />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="md:border md:border-slate-200 md:rounded-lg md:p-6 md:shadow-sm shadow-xs md:bg-white bg-transparent mb-3">
              <ShowPost userData={userData} posts={posts} setPost={setPost} />
            </div>
          </div>
          <div className="hidden md:block md:col-span-1 sticky top-15 h-fit">
            <div className="border border-slate-200 rounded-lg p-6 shadow-sm bg-white mb-3">
              <Analytics
                userData={userData}
                profileAnalytics={profileAnalytics}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};
