import { ProfileServices } from "../../dashboard/profileService";
import { ShowPost } from "./ShowPost";
import { useEffect, useState } from "react";
import { getPostFromServer } from "../../../services/userPostLinkServices";
import { Analytics } from "../../dashboard/Analytics";

export const Post = ({ userData, posts, setPost, profileAnalytics }) => {
  const [fetchloader, setFetchloader] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setFetchloader(true);

      try {
        const result = await getPostFromServer();

        if (result.success) {
          setPost(result?.post);
        } else {
          setPost([]);
          alert("Got error while loading the post");
        }
      } catch (err) {
        console.error(err);
        setPost([]);
      } finally {
        setFetchloader(false);
      }
    };

    fetchPosts();
  }, []);

  console.log(fetchloader);

  return (
    <>
      <div className="flex items-center justify-center my-15">
        <div className="w-6xl grid grid-cols-1 md:grid-cols-4 md:gap-4">
          <div className="hidden md:block md:col-span-1 sticky top-15 h-fit">
            <div className="border border-slate-200 rounded-lg p-6 shadow-sm bg-white mb-3">
              <ProfileServices userData={userData} />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="md:border md:border-slate-200 md:rounded-lg md:p-6 md:shadow- md:bg-white mb-3">
              <ShowPost
                userData={userData}
                posts={posts}
                setPost={setPost}
                fetchloader={fetchloader}
              />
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
        </div>
      </div>
    </>
  );
};
