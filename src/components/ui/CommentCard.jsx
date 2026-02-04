import { BiDislike, BiLike, BiSolidDislike, BiSolidLike } from "react-icons/bi";
import { BsIncognito } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/apiProfiles";
import { useUser } from "../../hooks/useUser";
import { useUpdateComment } from "../../hooks/useUpdateComment";
import { ADMIN_USER_ID } from "../../utils/admin";
import LikeButton from "./LikeButton";
import Spinner from "./Spinner";
import AdminCommentCard from "./AdminCommentCard";

function CommentCard({ comment, onReply }) {
  const {
    id,
    commentContent,
    commentLikes: initialLikes,
    commentDislikes: initialDislikes,
    user_id,
    isAnonymous,
  } = comment || {};
  const { user } = useUser();
  const { update, isLoading: isUpdating } = useUpdateComment();

  const { data: userData, isLoading } = useQuery({
    queryKey: ["profile", user_id],
    queryFn: () => getProfile(user_id),
  });

  const likesArr = initialLikes || [];
  const dislikesArr = initialDislikes || [];

  const isLiked = likesArr.includes(user.id);
  const isDisliked = dislikesArr.includes(user.id);

  function handleLike() {
    if (isUpdating) return;
    const newLikes = isLiked
      ? likesArr?.filter((id) => id !== user.id) || []
      : [...likesArr, user.id];
    const newDislikes = dislikesArr?.filter((id) => id !== user.id) || [];
    update({
      id,
      data: { commentLikes: newLikes, commentDislikes: newDislikes },
    });
  }
  function handleDislike() {
    if (isUpdating) return;
    const newDislikes = isDisliked
      ? dislikesArr.filter((id) => id !== user.id)
      : [...dislikesArr, user.id];
    const newLikes = likesArr.filter((id) => id !== user.id);
    update({
      id,
      data: { commentLikes: newLikes, commentDislikes: newDislikes },
    });
  }

  if (isLoading) return <Spinner />;

  const { username, gender, groupNumber } = userData || {};
  const isAdmin = user_id === ADMIN_USER_ID;

  if (isAdmin) return <AdminCommentCard comment={comment} onReply={onReply} />;

  const genderColors = {
    male: "bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300",
    female: "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300",
  };

  const selectedGenderStyle = genderColors[gender];

  return (
    <div
      className={`bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-md w-full sm:w-sm md:w-lg my-2`}
    >
      <div className="flex items-center justify-start pt-1 pb-3 my-0.5">
        {isAnonymous ? (
          <span
            className={`flex gap-1 sm:gap-1.5 sm:font-semibold items-center ${selectedGenderStyle} py-2 px-3 rounded-full w-fit capitalize`}
          >
            <span>
              <BsIncognito />{" "}
            </span>{" "}
            Anonymous
          </span>
        ) : (
          <span
            className={`flex gap-1 sm:gap-1.5 sm:font-semibold items-center ${selectedGenderStyle} py-2 px-3 rounded-full w-fit capitalize`}
          >
            <span>
              <FaUser />{" "}
            </span>{" "}
            {username || "user"}
          </span>
        )}
      </div>
      <div className="flex items-center justify-start pb-3 my-0.5">
        <p
          className={`text-sm font-bold ${selectedGenderStyle} rounded-full w-fit py-2 px-4 mr-2`}
        >
          {gender === "male" ? "Male" : "Female"}
        </p>
        <p
          className={`text-sm font-bold ${selectedGenderStyle} rounded-full w-fit py-2 px-4 mx-2`}
        >
          G{groupNumber}
        </p>
      </div>
      <p className="text-md text-zinc-600 font-medium mb-2 dark:text-zinc-300">
        {commentContent}
      </p>
      <div className="flex items-end justify-between pt-4 border-t border-t-zinc-300 dark:border-t-zinc-700">
        <div className="flex items-center gap-6">
          <LikeButton onClick={() => handleLike()}>
            {likesArr?.length || 0}
            {isLiked ? <BiSolidLike /> : <BiLike />}
          </LikeButton>
          <LikeButton onClick={() => handleDislike()} color="rose">
            {dislikesArr?.length || 0}
            {isDisliked ? <BiSolidDislike /> : <BiDislike />}
          </LikeButton>
        </div>
        <button
          onClick={onReply}
          className="w-20 bg-indigo-700 text-indigo-50 rounded-md py-2 px-3 cursor-pointer dark:bg-indigo-600 dark:hover:bg-indigo-700"
        >
          Reply
        </button>
      </div>
    </div>
  );
}

export default CommentCard;
