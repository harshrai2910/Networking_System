const API_URL = import.meta.env.VITE_API_URL;

export const createPostFromServer = async (data) => {
  const formData = new FormData();
  const content = data.content?.trim();
  const postImage = data.postImage?.[0];

  if (!content && !postImage) {
    return {
      success: false,
      message: "Please add text or an image",
    };
  }

  if (content) {
    formData.append("content", data.content);
  }

  if (postImage) {
    formData.append("postImage", postImage);
  }

  const response = await fetch(`${API_URL}/api/user/profile/create-post`, {
    method: "post",
    credentials: "include",
    body: formData,
  });

  return await response.json();
};

export const getPostFromServer = async () => {
  const response = await fetch(`${API_URL}/api/user/profile/posts`, {
    credentials: "include",
  });

  return await response.json();
};

export const getOthersPostFromServer = async ({ id }) => {
  const response = await fetch(`${API_URL}/api/user/profile/posts/${id}`, {
    credentials: "include",
  });

  return await response.json();
};

export const deletePostFromServer = async (data) => {
  const response = await fetch(`${API_URL}/api/user/profile/post/delete`, {
    method: "delete",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
};

export const getAllPostsFromServer = async (skip) => {
  const response = await fetch(`${API_URL}/api/user/getallPost/${skip}`, {
    credentials: "include",
  });

  return await response.json();
};

export const putLikesFromServer = async (postId) => {
  const response = await fetch(`${API_URL}/api/user/post/${postId}`, {
    method: "put",
    credentials: "include",
  });

  return await response.json();
};

export const postImpressionFromServer = async (postId) => {
  const response = await fetch(
    `${API_URL}/api/user/post/impression/${postId}`,
    {
      method: "put",
      credentials: "include",
    },
  );

  return await response.json();
};

export const getProfileAnalytics = async (skip) => {
  const response = await fetch(`${API_URL}/api/user/post/analytics`, {
    credentials: "include",
  });

  return await response.json();
};
