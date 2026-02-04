import { useForm } from "react-hook-form";

function CommentForm({
  onSubmit,
  isCreating,
  placeholder = "Add a comment...",
  buttonText = "Post Comment",
  hasAnonymousOption = true,
}) {
  const { register, handleSubmit, reset } = useForm();

  function handleFormSubmit(data) {
    onSubmit(data, {
      onSuccess: () => {
        reset();
      },
    });
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="mb-8">
      <textarea
        {...register("commentContent", { required: "This field is required" })}
        placeholder={placeholder}
        className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-lg p-4 text-zinc-800 dark:text-zinc-200"
        disabled={isCreating}
      />
      {hasAnonymousOption && (
        <div className="flex items-center mt-4">
          <input
            type="checkbox"
            id="isAnonymous"
            {...register("isAnonymous")}
            className="mr-2"
            disabled={isCreating}
          />
          <label htmlFor="isAnonymous">Post Anonymously</label>
        </div>
      )}
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg mt-4"
        disabled={isCreating}
      >
        {isCreating ? "Posting..." : buttonText}
      </button>
    </form>
  );
}

export default CommentForm;
