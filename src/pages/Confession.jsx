import { useParams } from "react-router";
import { useState } from "react";
import { useConfessions } from "../hooks/useConfessions";
import MessageCard from "../components/ui/MessageCard";
import Spinner from "../components/ui/Spinner";
import useComments from "../hooks/useComments";
import CommentCard from "../components/ui/CommentCard";
import { useAddComment } from "../hooks/useAddComment";
import { useUser } from "../hooks/useUser";
import CommentForm from "../components/ui/CommentForm";
import AdminCard from "../components/ui/AdminCard";
import { ADMIN_USER_ID } from "../utils/admin";

function Confession() {
  const { confessionId } = useParams();
  const { confessions, isLoading: isConfessionsLoading } = useConfessions();
  const { comments, isLoading: isCommentsLoading } = useComments(confessionId);
  const { createComment, isCreating } = useAddComment();
  const { user } = useUser();
  const [replyingTo, setReplyingTo] = useState(null);

  if (isConfessionsLoading || isCommentsLoading) return <Spinner />;

  const confession = confessions?.find(
    (confession) => confession?.id === Number(confessionId),
  );

  function handleCommentSubmit(data, options) {
    createComment(
      {
        ...data,
        isAnonymous: !!data.isAnonymous, // Fix for boolean conversion
        confession_id: Number(confessionId),
        user_id: user.id,
        parent_id: replyingTo,
      },
      {
        ...options,
        onSuccess: () => {
          options.onSuccess();
          setReplyingTo(null);
        },
      },
    );
  }

  const commentsByParentId = (comments || []).reduce((acc, comment) => {
    (acc[comment.parent_id] ||= []).push(comment);
    return acc;
  }, {});

  function renderComments(parentId) {
    const commentsToRender = commentsByParentId[parentId] || [];
    return (
      <div className="space-y-4">
        {commentsToRender.map((comment) => (
          <div
            key={comment.id}
            className="ml-4 pl-4 border-l-2 border-zinc-300 dark:border-zinc-700"
          >
            <CommentCard
              comment={comment}
              onReply={() => setReplyingTo(comment.id)}
            />
            {replyingTo === comment.id && (
              <div className="mt-4">
                <CommentForm
                  onSubmit={handleCommentSubmit}
                  isCreating={isCreating}
                  placeholder="Write a reply..."
                  buttonText="Post Reply"
                />
              </div>
            )}
            {renderComments(comment.id)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-200 pt-16 pb-12 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
      <div className="container mx-auto p-4">
        {confession?.user_id == ADMIN_USER_ID ? (
          <AdminCard confession={confession} />
        ) : (
          <MessageCard confession={confession} />
        )}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Comments</h2>
          <CommentForm onSubmit={handleCommentSubmit} isCreating={isCreating} />
          {renderComments(null)}
        </div>
      </div>
    </div>
  );
}

export default Confession;
