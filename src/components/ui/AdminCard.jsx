import { BiDislike, BiLike, BiSolidDislike, BiSolidLike } from "react-icons/bi";
import { BsIncognito } from "react-icons/bs";
import { HiOutlineCode } from "react-icons/hi";
import LikeButton from "./LikeButton";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/apiProfiles";
import Spinner from "./Spinner";
import { useUpdateConfession } from "../../hooks/useUpdateConfession";
import { useUser } from "../../hooks/useUser";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

function MessageCard({ confession }) {
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      const currentLastRead = localStorage.getItem("lastReadConfessionId");
      if (!currentLastRead || confession.id > parseInt(currentLastRead, 10)) {
        localStorage.setItem("lastReadConfessionId", confession.id);
      }
    }
  }, [inView, confession.id]);

  const navigate = useNavigate();
  const {
    id,
    isAnonymous,
    user_id,
    content,
    likes: initialLikes,
    dislikes: initialDislikes,
  } = confession;
  const { update, isLoading: isUpdating } = useUpdateConfession();
  const { user } = useUser();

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
    update({ id, data: { likes: newLikes, dislikes: newDislikes } });
  }
  function handleDislike() {
    if (isUpdating) return;
    const newDislikes = isDisliked
      ? dislikesArr.filter((id) => id !== user.id)
      : [...dislikesArr, user.id];
    const newLikes = likesArr.filter((id) => id !== user.id);
    update({ id, data: { likes: newLikes, dislikes: newDislikes } });
  }

  //fetch the user data
  const { data: userData, isLoading } = useQuery({
    queryKey: ["profile", user_id],
    queryFn: () => getProfile(user_id),
  });

  const { username, gender, groupNumber } = userData || {};

  if (isLoading) return <Spinner />;

  const stateColors = {
    anon: "bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300",
    pub: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
  };
  const state = isAnonymous ? "anon" : "pub";
  const selectedGenderStyle = stateColors[state];
  return (
    <div
      ref={ref}
      id={`confession-${confession.id}`}
      className="bg-white dark:bg-zinc-800  p-4 rounded-xl shadow-md w-2xs sm:w-sm md:w-lg my-2 mx-3"
    >
      <div>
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
              <HiOutlineCode />{" "}
            </span>{" "}
            {username || "user"}
          </span>
        )}
      </div>
      <div className="flex items-center justify-start pt-1 pb-3 mt-0.5 mb-3">
        <p
          className={`text-sm font-bold ${selectedGenderStyle} rounded-full w-fit py-2 px-4 mr-2`}
        >
          {gender === "male" ? "Male" : "Female"}
        </p>
        <p
          className={`text-sm font-bold ${selectedGenderStyle} rounded-full w-fit py-2 px-4 mx-2`}
        >
          {isAnonymous ? `G${groupNumber}` : `Dev`}
        </p>
      </div>
      <p className="text-md text-zinc-600 font-medium mb-2 dark:text-zinc-300">
        {content}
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
        <div>
          <button
            onClick={() => navigate(`/feed/${confession.id}`)}
            className="w-20 bg-indigo-700 text-indigo-50 rounded-md py-2 px-3 cursor-pointer dark:bg-indigo-600 dark:hover:bg-indigo-700"
          >
            Reply
          </button>
        </div>
      </div>
    </div>
  );
}

export default MessageCard;
