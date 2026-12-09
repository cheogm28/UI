import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuContentListItem,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import type { Category } from "../interfaces/category"

interface Props {
  onClick: (url: string) => void
  categories: Category[]
}

const CategoryButton = ({ category, onClick }: { category: Category; onClick: Props["onClick"] }) => (
  <Button
    variant="ghost"
    className="w-full justify-start font-semibold text-muted-foreground"
    onClick={() => { onClick(category.URL) }}
  >
    {category.label}
  </Button>
)

const FlatLinks = ({ categories, onClick }: Props) => (
  <>
    {categories.map((category) => (
      <Button
        key={category.URL}
        variant="link"
        className="font-semibold text-muted-foreground"
        onClick={() => { onClick(category.URL) }}
      >
        {category.label}
      </Button>
    ))}
  </>
)

const MoreMenu = ({ categories, onClick }: Props) => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul>
            {categories.map((category) => (
              <NavigationMenuContentListItem key={category.URL}>
                <CategoryButton category={category} onClick={onClick} />
              </NavigationMenuContentListItem>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
)

const MOBILE_COUNT = 3

// sm: everything inside a single menu
const SmallNavigation = (props: Props) => <MoreMenu {...props} />

// md: first 4 options flat, the rest in a "More" menu
const MediumNavigation = ({ categories, onClick }: Props) => (
  <>
    <FlatLinks categories={categories.slice(0, MOBILE_COUNT)} onClick={onClick} />
    {categories.length > MOBILE_COUNT && (
      <MoreMenu categories={categories.slice(MOBILE_COUNT)} onClick={onClick} />
    )}
  </>
)

// lg: all options flat
const LargeNavigation = (props: Props) => <FlatLinks {...props} />

export const Navigation = ({ onClick, categories }: Props) => {
  if (!categories || categories.length === 0) return null

  return (
    <nav className="flex flex-1 justify-center gap-2 text-sm">
      <div className="flex md:hidden"><SmallNavigation onClick={onClick} categories={categories} /></div>
      <div className="hidden items-center gap-2 md:flex lg:hidden"><MediumNavigation onClick={onClick} categories={categories} /></div>
      <div className="hidden items-center gap-8 lg:flex"><LargeNavigation onClick={onClick} categories={categories} /></div>
    </nav>
  )
}


// this was maed using AI agent 
/*
inside this folder .../src/shop/pages/home/ui please create a React arrow function component that is a navigation with hidden options based on the NavigationMenu NavigationMenuList NavigationMenuItem NavigationMenuTrigger NavigationMenuContentListItem of shadcn that in sm shows everything inside a NavigationMenuConten when md 4 options and the lastone a NavigationMenuConten and lg all options flat, which means the navigation will see all option 4 options with a shrink options submenu and sm only shrink.
divde the 3 types of navigations in components inside the principal components and wrap them with div that has the hidden and show so anyone can in simply view know when they are shwon.
the navigation must recived the prop {onClick:(string)=>void,categories:Category[]} the Category is a interface type Category  from "./HeaderNavigation" the idea is it displays the label and trigger  the onCLick function with the URL as param ()=>{onCLick(category.URL)} looping for each catogory under categories. 
The flat version is in the .../src/shop/pages/home/ui/HeaderNavigation.tsx and it works as I want you can see the usage on HomeHeader my idea is home header calls Navigation componente it wraps 3 components each inside in a tailwind sm , md or lg div and it appears depnding of the case try to re use as much as possible and separate in mini components if they are mini components that are not used in other components they can be private inside the file of the aprent coponent.

*/