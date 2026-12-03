import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type PropsWithChildren, type ReactElement, type ReactNode } from 'react'


interface Props {
    title: string,
    icon: ReactNode
}

export const StatsCard =({title, icon, children}:PropsWithChildren<Props>): ReactElement => {
    return (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <span className="h-4 w-4 text-muted-foreground" >
                {icon}
            </span>
          </CardHeader>
          <CardContent>
            {children}            
          </CardContent>
        </Card>
    )
}
