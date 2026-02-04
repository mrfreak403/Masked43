import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { UseLogin } from "../hooks/UseLogin";

function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { login, isLoading } = UseLogin();

  return (
    <form
      className="w-2xs sm:w-sm md:w-lg mx-auto my-16 p-8 bg-white shadow-2xl rounded-2xl border border-zinc-100 dark:bg-zinc-800 dark:border-zinc-700"
      onSubmit={handleSubmit((data) => login(data))}
    >
      <h1 className="text-center mb-8 text-indigo-700 text-3xl font-bold tracking-tight dark:text-indigo-50">
        Sign In
      </h1>

      <div className="flex flex-col my-4">
        <label
          htmlFor="email"
          className="mb-1.5 ml-1 text-sm font-medium text-zinc-700 dark:text-zinc-100"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          disabled={isLoading}
          placeholder="you@example.com"
          {...register("email", { required: "Email is required" })}
          className="p-2.5 w-full outline-none border border-zinc-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 rounded-lg transition-all dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col my-4">
        <label
          htmlFor="password"
          className="mb-1.5 ml-1 text-sm font-medium text-zinc-700 dark:text-zinc-100"
        >
          Password
        </label>
        <input
          type="password"
          id="password"
          placeholder="••••••••"
          disabled={isLoading}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
          className="p-2.5 w-full outline-none border border-zinc-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 rounded-lg transition-all dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />
        {errors.password && (
          <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 mt-4 bg-indigo-700 hover:bg-indigo-800 active:transform active:scale-[0.98] transition-all rounded-lg text-white font-bold shadow-lg shadow-indigo-200 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:shadow-none"
      >
        Sign In
      </button>
      <div className="block text-center text-sm text-zinc-700 font-medium mt-4 dark:text-zinc-100">
        don't have account ?
        <span>
          <Link
            to="/signup"
            className="hover:text-indigo-600 hover:font-bold dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {" "}
            Sign Up{" "}
          </Link>
          .
        </span>
      </div>
    </form>
  );
}
export default SignInForm;
