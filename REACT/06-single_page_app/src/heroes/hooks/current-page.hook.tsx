import { useSearchParams } from 'react-router';

const tabsPages = ['All', 'favorites', 'heroes', 'villains'];

export default function useCurrentPage() {
    const [URLSearchParams, _] = useSearchParams();

  let currentTab = URLSearchParams.get('page') ?? 'all';
  
   if (0 > tabsPages.findIndex((tab) => tab === currentTab)) {
    currentTab = 'all';
  };

  return currentTab
}
