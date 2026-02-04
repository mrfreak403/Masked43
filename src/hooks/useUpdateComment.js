import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateComment } from "../services/apiComments";

export function useUpdateComment() {
  const queryClient = useQueryClient();

  const { mutate: update, isLoading } = useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
    onError: (err) => {
      console.error(err);
    },
  });

  return { update, isLoading };
}
