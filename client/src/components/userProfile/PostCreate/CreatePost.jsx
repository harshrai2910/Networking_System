import { useForm } from "react-hook-form";
import { createPostFromServer } from "../../../services/userPostLinkServices";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Sm_loader } from "../../Sm_Loader";
import profileImg from "../../../images/ProfileImg.png";
import { FiUploadCloud } from "react-icons/fi";
import { IoImages } from "react-icons/io5";
import { AiOutlineInfoCircle } from "react-icons/ai";

export const CreatePost = ({ setPost, userData }) => {
  const { register, handleSubmit, watch } = useForm();
  const navigate = useNavigate();
  const [disabled, setDisabled] = useState(false);
  const postImage = watch("postImage");

  const imagePreview = postImage?.[0]
    ? URL.createObjectURL(postImage[0])
    : null;

  const onSubmit = async (data) => {
    if (!data.content?.trim() && !data.postImage?.[0]) {
      alert("Please add text or an image");
      return;
    }

    setDisabled(true);

    try {
      const result = await createPostFromServer(data);

      if (result.success) {
        navigate("/profile/post");
      } else {
        setDisabled(true);
        alert(result.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong while creating the post");
    } finally {
      setDisabled(false);
    }
  };

  return (
    <div className="flex items-start justify-center min-h-full px-0 md:px-4 mt-6 sm:mt-15 mb-13">
      <div className="w-full max-w-2xl bg-white md:rounded-lg md:shadow-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 pt-10 sm:pt-4 border-b border-gray-100 bg-blue-50/70">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">
            Create Post
          </h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={userData?.profile ? `${userData?.profile}` : profileImg}
                alt="profile"
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-blue-100 shadow-sm"
              />
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-gray-800 truncate">
                  {userData?.firstName} {userData?.lastName}
                </h2>
                <p className="text-xs text-gray-400 font-medium">
                  Share your thoughts with your network
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={disabled}
              className={`shrink-0 min-w-20 flex items-center justify-center px-5 py-2 md:px-7 rounded-lg font-semibold text-white shadow-sm transition-all duration-200
            ${
              disabled
                ? "bg-blue-50 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:shadow-md active:scale-95 cursor-pointer"
            }`}
            >
              {!disabled ? "Post" : <Sm_loader />}
            </button>
          </div>

          {/* Textarea */}
          <textarea
            placeholder="What do you want to talk about?"
            {...register("content")}
            className="w-full text-base md:text-lg font-medium text-gray-800 placeholder:text-gray-400 p-4 rounded-xl min-h-48 resize-none 
            bg-gray-50/50 border border-gray-200 transition-all focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-100"
          />

          {/* Upload section */}
          <div className="flex flex-col w-full">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Add Image
              </span>
              <span className="text-gray-500 text-xs font-medium flex items-center gap-1">
                <AiOutlineInfoCircle className="text-base" />
                Up to 1 file (Image)
              </span>
            </div>

            <label className="group relative flex flex-col items-center justify-center w-full min-h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-blue-50/50 hover:border-blue-500 transition-all duration-200">
              <div className="flex flex-col items-center justify-center py-5 text-center">
                <div className="p-3 rounded-full bg-white shadow-sm border border-gray-100 group-hover:scale-107 transition-transform duration-200">
                  <FiUploadCloud className="text-3xl text-blue-500" />
                </div>

                <span className="mt-3 text-blue-600 font-semibold text-sm flex items-center gap-2 px-5 py-2 bg-blue-100 group-hover:bg-blue-200 rounded-full transition-colors">
                  <IoImages />
                  Click to upload
                </span>

                <p className="text-xs text-gray-400 mt-2">
                  JPG, PNG, JPEG • Max 5MB
                </p>
              </div>

              <input
                type="file"
                {...register("postImage")}
                accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                className="hidden"
              />
            </label>

            {imagePreview && (
              <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-2 flex justify-center shadow-sm">
                <img
                  src={imagePreview}
                  alt="Selected media preview"
                  className="max-h-72 w-auto rounded-lg object-contain"
                />
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
