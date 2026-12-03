import { getSummary } from '../actions/get-summary.action';
import { useQuery } from '@tanstack/react-query';

export default function useCustomSummary() {

    return useQuery({
        queryKey: ['hero-summary'],
        queryFn: getSummary,
        staleTime: 1000 * 60 * 5
    });
}
