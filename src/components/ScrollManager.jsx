import { useEffect, useRef } from "react";

function ScrollManager({
  confessions,
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  status,
}) {
  const initialScrollDone = useRef(false);

  useEffect(() => {
    // Wait until data is loaded and we haven't finished the initial positioning
    if (
      status !== "success" ||
      confessions.length === 0 ||
      initialScrollDone.current
    ) {
      return;
    }

    const lastReadConfessionId = localStorage.getItem("lastReadConfessionId");

    // Case A: No history exists. Scroll to newest (bottom) and we are done.
    if (!lastReadConfessionId) {
      window.scrollTo(0, document.body.scrollHeight);
      initialScrollDone.current = true;
      return;
    }

    // Case B: History exists. Check if it's in the current loaded list.
    const confessionExists = confessions.some(
      (c) => c.id.toString() === lastReadConfessionId,
    );

    if (confessionExists) {
      // SUCCESS: Found it. The element should be in the DOM now.
      const element = document.getElementById(
        `confession-${lastReadConfessionId}`,
      );
      if (element) {
        element.scrollIntoView({ behavior: "auto", block: "center" });
        initialScrollDone.current = true;
      }
      return;
    }

    // Case C: History exists but NOT in current batch.
    if (hasNextPage && !isFetchingNextPage) {
      // Keep loading previous pages until we find it.
      fetchNextPage();
    } else if (!hasNextPage) {
      // Case D: We searched all pages and didn't find the ID (e.g., it was deleted).
      // Fallback to bottom.
      window.scrollTo(0, document.body.scrollHeight);
      initialScrollDone.current = true;
    }
  }, [confessions, status, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return null; // This component does not render anything
}

export default ScrollManager;
