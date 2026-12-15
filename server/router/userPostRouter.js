const express = require("express");
const userPostRouter = express.Router();
const userPostController = require("../controller/userPostController");
const isAuth = require("../middleware/isAuth");
const { upload } = require("../middleware/multer");

userPostRouter.post(
  "/profile/create-post",
  isAuth,
  upload.single("postImage"),
  userPostController.createPost,
);

userPostRouter.get("/profile/posts", isAuth, userPostController.getPosts);
userPostRouter.get("/profile/posts/:id", isAuth, userPostController.OthersPost);

userPostRouter.delete(
  "/profile/post/delete",
  isAuth,
  userPostController.deletePost,
);

userPostRouter.get("/getallPost/:skip", isAuth, userPostController.getAllPosts);
userPostRouter.put("/post/:postId", isAuth, userPostController.putLikePost);
userPostRouter.put(
  "/post/impression/:postId",
  isAuth,
  userPostController.recordPostImpression,
);

userPostRouter.get(
  "/post/analytics",
  isAuth,
  userPostController.getPostAnalytics,
);

userPostRouter.get("/post/:otherUserId", userPostController.getOtherUsersPosts);

module.exports = userPostRouter;
