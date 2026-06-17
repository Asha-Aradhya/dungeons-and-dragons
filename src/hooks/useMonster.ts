import { useQuery } from '@tanstack/react-query';
import { getMonster } from '@api/dndAPI';

export const useMonster = (slug: string) =>
  useQuery({
    queryKey: ['monster', slug],
    queryFn: () => getMonster(slug),
    staleTime: Infinity,
  });
