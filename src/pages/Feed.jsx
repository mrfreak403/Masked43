import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import AddConfession from "../components/AddConfession";
import AdminCard from "../components/ui/AdminCard";
import Footer from "../components/ui/Footer";
import MessageCard from "../components/ui/MessageCard";
import Spinner from "../components/ui/Spinner";
import { useConfessions } from "../hooks/useConfessions";
import { ADMIN_USER_ID } from "../utils/admin";
import ScrollManager from "../components/ScrollManager";

function Feed() {
  const year = new Date().getFullYear();
  const {
    confessions,
    status,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useConfessions();

  const { ref: topRef, inView: topInView } = useInView();

  // 1. Automatic Infinite Scroll (Manual/Top-of-feed loading)
  useEffect(() => {
    if (topInView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [topInView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === "loading" && confessions.length === 0)
    return (
      <div className="h-screen bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center">
        <Spinner />
      </div>
    );

  return (
    <div className="min-h-screen bg-zinc-200 pt-16 pb-12 dark:bg-zinc-900">
      <ScrollManager
        confessions={confessions}
        status={status}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
      />
      {/* Target for infinite scroll loading older messages */}
      <div
        ref={topRef}
        className="h-10 w-full flex justify-center items-center"
      >
        {isFetchingNextPage && <Spinner />}
      </div>

      {confessions
        .slice()
        .reverse()
        .map((confession) =>
          confession.user_id === ADMIN_USER_ID ? (
            <AdminCard key={confession.id} confession={confession} />
          ) : (
            <MessageCard key={confession.id} confession={confession} />
          ),
        )}

      <AddConfession />
      <Footer>© Benoni {year}. All rights preserved</Footer>
    </div>
  );
}

export default Feed;
