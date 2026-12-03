import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSearchParams } from 'react-router'

interface Props {
    total?: number,
}

export default function Pagination({ total = 1 }: Props) {

    const [URLSearchParams, SetURLSearchParams] = useSearchParams();

    let currentPage = URLSearchParams.get('limit') ? Number(URLSearchParams.get('limit')) : 5;
    let offset = URLSearchParams.get('offset') ? Number(URLSearchParams.get('offset')) : 1;

    if (isNaN(offset)) {
        offset = 1;
    }
    if (isNaN(currentPage)) {
        currentPage = 6;
    }

    const onCLickHandler = (offset: number) => {
        console.log(offset);
        if (offset < 1 || offset > total) return

        URLSearchParams.set('offset', `${offset}`);
        SetURLSearchParams(URLSearchParams);
    }

    return <>
        <div className="flex items-center justify-center space-x-2">
            <Button
                disabled={currentPage === 1}
                variant="outline" size="sm" >
                <ChevronLeft className="h-4 w-4" />
                Previous
            </Button>

            {
                Array.from({ length: total > 5 ? 5 : total }).map((_, index) => (
                    <Button onClick={() => onCLickHandler((index + 1))} key={index} variant={offset === index + 1 ? "default" : "outline"} size="sm">
                        {index + 1}
                    </Button>)
                )

            }
            {total > 5 && <></>}

            <Button
                disabled={currentPage == total}
                variant="outline" size="sm">
                Next
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div >
    </>
}
