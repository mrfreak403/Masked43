import { useForm } from "react-hook-form";
import { useAddConfession } from "../hooks/useAddConfession";
import { useUser } from "../hooks/useUser";

function CreateConfessionForm({ onCloseModal }) {
  const { register, handleSubmit, reset } = useForm();
  const { addConfession, isLoading: isCreating } = useAddConfession();
  const { user, isLoading: isUserLoading } = useUser();

  function onSubmit(data) {
    if (!user?.id) return;

    const confessionData = {
      ...data,
      user_id: user.id,
      // gender: user.user_metadata.gender,
      // groupNumber: user.user_metadata.groupNumber,
    };

    addConfession(confessionData, {
      onSuccess: () => {
        reset();
        onCloseModal?.();
      },
    });
  }

  return (
    <form
      className="w-2xs sm:w-sm md:w-lg mx-auto p-8 bg-white shadow-2xl rounded-2xl border border-zinc-100 dark:bg-zinc-800 dark:border-zinc-700"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="text-center mb-8 text-indigo-700 text-3xl font-bold tracking-tight dark:text-indigo-50">
        Create Confession
      </h1>

      <div className="space-y-5">
        <div className="flex flex-col">
          <label
            htmlFor="content"
            className="mb-1.5 ml-1 text-sm font-medium text-zinc-700 dark:text-zinc-100"
          >
            Content
          </label>
          <textarea
            id="content"
            placeholder="What's on your mind?"
            className="p-2.5 w-full outline-none border border-zinc-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 rounded-lg transition-all dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-400"
            {...register("content", { required: "This field is required" })}
          />
        </div>

        <div className="flex items-center gap-6 py-2 ml-1">
          <label className="flex items-center cursor-pointer group">
            <input
              type="checkbox"
              id="isAnonymous"
              defaultChecked
              className="w-4 h-4 accent-indigo-600"
              {...register("isAnonymous")}
            />
            <span className="ml-2 text-sm text-zinc-600 group-hover:text-indigo-600 dark:text-zinc-100">
              Post Anonymously
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 mt-4 bg-indigo-700 hover:bg-indigo-800 active:transform active:scale-[0.98] transition-all rounded-lg text-white font-bold shadow-lg shadow-indigo-200 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:shadow-none"
          disabled={isCreating || isUserLoading}
        >
          {isCreating || isUserLoading ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
}

export default CreateConfessionForm;
