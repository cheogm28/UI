import { NavLink, useLocation } from 'react-router'
import {
    NavigationMenu, NavigationMenuItem,
    NavigationMenuLink, NavigationMenuList
} from '../ui/navigation-menu'
import { cn } from '@/lib/utils';

export default function HeroesNav() {
    const { pathname } = useLocation();

    const isActive = (option: string) => {
        return pathname === option;
    }

    return (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuLink className={cn(isActive('/') && "bg-slate-200 rounded-md", "p2")} 
                    render={<NavLink to='/'>Home</NavLink>}>

                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className={cn(isActive('/search') && "bg-slate-200 rounded-md", "p2")}
                        render={<NavLink to='/search'>Search</NavLink>}>
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    )
}
