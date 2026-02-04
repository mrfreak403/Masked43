import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateConfession } from "../services/apiConfessions";

export function useUpdateConfession() {
  const queryClient = useQueryClient();

  const { mutate: update, isLoading } = useMutation({
    mutationFn: updateConfession,
    onSuccess: () => {
      queryClient.invalidateQueries("confessions");
    },
  });

  return { update, isLoading };
}
