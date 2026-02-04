import { useMutation } from "@tanstack/react-query";
import { signUp as signupApi } from "../services/apiAuth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export function useSignUp() {
  const navigate = useNavigate();
  const { mutate: signUp, isLoading } = useMutation({
    mutationFn: signupApi,
    onSuccess() {
      toast.success("Account successfully created!");
      navigate("/feed", { replace: true });
    },
    onError(err) {
      toast.error(err.message);
    },
  });

  return { signUp, isLoading };
}
