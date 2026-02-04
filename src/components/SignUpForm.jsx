import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { useSignUp } from "../hooks/UseSignUp";

function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signUp, isLoading } = useSignUp();

  return (
    <form
      className=" w-2xs sm:w-sm md:w-lg mx-auto my-16 p-8 bg-white shadow-2xl rounded-2xl border border-zinc-100 dark:bg-zinc-800 dark:border-zinc-700"
      onSubmit={handleSubmit((data) => signUp(data))}
    >
      <h1 className="text-center mb-8 text-indigo-700 text-3xl font-bold tracking-tight dark:text-indigo-50">
        Create Account
      </h1>

      <div className="space-y-5">
        {/* Input Group */}
        <div className="flex flex-col">
          <label
            htmlFor="username"
            className="mb-1.5 ml-1 text-sm font-medium text-zinc-700 dark:text-zinc-100"
          >
            Username
          </label>
          <input
            type="text"
            id="username"
            placeholder="benoni"
            disabled={isLoading}
            {...register("username", { required: "Username is required" })}
            className="p-2.5 w-full outline-none border border-zinc-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 rounded-lg transition-all dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
          {errors.username && (
            <p className="text-red-500 text-xs mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="email"
            className="mb-1.5 ml-1 text-sm font-medium text-zinc-700 dark:text-zinc-100"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="you@example.com"
            disabled={isLoading}
            {...register("email", { required: "Email is required" })}
            className="p-2.5 w-full outline-none border border-zinc-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 rounded-lg transition-all dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col">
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
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Radio Group */}
        <div className="flex items-center gap-6 py-2 ml-1">
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="gender"
              id="male"
              value="male"
              disabled={isLoading}
              {...register("gender", { required: "Gender is required" })}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="ml-2 text-sm text-zinc-600 group-hover:text-indigo-600 dark:text-zinc-100">
              Male
            </span>
          </label>
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="gender"
              id="female"
              value="female"
              disabled={isLoading}
              {...register("gender", { required: "Gender is required" })}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="ml-2 text-sm text-zinc-600 group-hover:text-indigo-600 dark:text-zinc-100">
              Female
            </span>
          </label>
          {errors.gender && (
            <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>
          )}
        </div>

        {/* Select Group */}
        <div className="flex flex-col">
          <label
            htmlFor="group"
            className="mb-1.5 ml-1 text-sm font-medium text-zinc-700 dark:text-zinc-100"
          >
            Group Number
          </label>
          <select
            name="group"
            id="group"
            disabled={isLoading}
            {...register("groupNumber", {
              required: "Group number is required",
            })}
            className="outline-none border border-zinc-300 focus:border-indigo-600 p-2.5 rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          {errors.groupNumber && (
            <p className="text-red-500 text-xs mt-1">
              {errors.groupNumber.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 mt-4 bg-indigo-700 hover:bg-indigo-800 active:transform active:scale-[0.98] transition-all rounded-lg text-white font-bold shadow-lg shadow-indigo-200 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:shadow-none"
        >
          Sign Up
        </button>
        <div className="block text-center text-sm text-zinc-700 font-medium mt-4 dark:text-zinc-100">
          Already have an account ?
          <span>
            <Link
              to="/login"
              className="hover:text-indigo-600 hover:font-bold dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              {" "}
              Sign In{" "}
            </Link>
            .
          </span>
        </div>
      </div>
    </form>
  );
}
export default SignUpForm;
