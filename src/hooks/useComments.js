import { useQuery } from "@tanstack/react-query";
import { getComments } from "../services/apiComments";

export default function useComments(confessionId) {
  const {
    isLoading,
    data: comments,
    error,
  } = useQuery({
    queryKey: ["comments", confessionId],
    queryFn: () => getComments(confessionId),
  });

  return { isLoading, comments, error };
}
