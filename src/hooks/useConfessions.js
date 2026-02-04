import { useInfiniteQuery } from "@tanstack/react-query";
import { getConfessions } from "../services/apiConfessions";
import { PAGE_SIZE } from "../utils/constants";

export function useConfessions() {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["confessions"],
    queryFn: getConfessions,
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < PAGE_SIZE) {
        return null;
      }
      return pages.length + 1;
    },
  });

  const confessions = data?.pages.flatMap((page) => page) ?? [];

  return {
    confessions,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  };
}
