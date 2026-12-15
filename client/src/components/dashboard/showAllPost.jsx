import { useState } from "react";
import { useEffect } from "react";
import { PostCard } from "./PostCard";
import { getAllPostsFromServer } from "../../services/userPostLinkServices";
import { Sm_loader } from "../Sm_Loader";
import InfiniteScroll from "react-infinite-scroll-component";
import FetchLoader from "../FetchLoader";

export const ShowAllPost = ({ userData, AllPosts, setAllPosts }) => {
  const [skip, setSkip] = useState(5);
  const [hasMore, setHasMore] = useState(true);
  const [loader, setLoader] = useState(false);

  const handlefetchMore = () => {
    setLoader(true);
    getAllPostsFromServer(skip).then((result) => {
      setAllPosts((prev) => [...prev, ...result.usersPost]);
      setHasMore(result.hasMore);
      setSkip((prev) => prev + 5);
      setLoader(false);
    });
  };

  useEffect(() => {
    if (AllPosts) {
      setAllPosts(AllPosts);
    }
  }, [AllPosts]);

  return (
    <>
      <div className="flex flex-col md:gap-4 gap-2">
        <h1 className="font-medium text-xl hidden md:block">All Activity</h1>
        <InfiniteScroll
          dataLength={AllPosts.length}
          next={handlefetchMore}
          hasMore={hasMore}
          loader={<FetchLoader />}
        >
          {AllPosts?.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              userData={userData}
              setAllPosts={setAllPosts}
            />
          ))}
        </InfiniteScroll>
      </div>
    </>
  );
};
