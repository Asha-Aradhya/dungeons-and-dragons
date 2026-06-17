import { useInfiniteQuery } from '@tanstack/react-query';
import { getMonsters } from '@api/dndAPI';

export const useMonsters = (search: string) => {
  return useInfiniteQuery({
    queryKey: ['monsters', search],
    queryFn: ({ pageParam }) => getMonsters({ page: pageParam, search }),
    initialPageParam: 1,
    // open5e returns a `next` URL when more pages exist; the next page is just the page after.
    getNextPageParam: (lastPage, allPages) => (lastPage.next ? allPages.length + 1 : undefined),
    staleTime: Infinity,
  });
};
