// src/hooks/usePagination.js
import { useState, useCallback } from 'react';

export const usePagination = (items, itemsPerPage = 12) => {
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const paginatedItems = items.slice(0, page * itemsPerPage);

  const loadMore = useCallback(() => {
    setPage(prevPage => {
      const nextPage = prevPage + 1;
      if (nextPage * itemsPerPage >= items.length) {
        setHasMore(false);
      }
      return nextPage;
    });
  }, [items.length, itemsPerPage]);

  const reset = useCallback(() => {
    setPage(1);
    setHasMore(true);
  }, []);

  return {
    paginatedItems,
    hasMore,
    loadMore,
    reset,
    page
  };
};
