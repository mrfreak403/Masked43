import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../services/apiComments";

export function useAddComment() {
  const queryClient = useQueryClient();

  const { mutate: createComment, isLoading: isCreating } = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
    onError: (err) => {
      console.error(err);
    },
  });

  return { createComment, isCreating };
}
