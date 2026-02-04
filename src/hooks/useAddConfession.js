import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addConfession as addConfessionApi } from "../services/apiConfessions";
import toast from "react-hot-toast";

export function useAddConfession() {
  const queryClient = useQueryClient();

  const { mutate: addConfession, isLoading } = useMutation({
    mutationFn: addConfessionApi,
    onSuccess: () => {
      toast.success("Confession submitted successfully!");
      queryClient.invalidateQueries("confessions");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { addConfession, isLoading };
}
