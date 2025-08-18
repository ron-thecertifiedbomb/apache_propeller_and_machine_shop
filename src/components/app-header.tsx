import { Link, NavLink, useLocation } from 'react-router-dom'
import { mainMenu } from '@/config/menu'
import { cn } from '@/lib/utils'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AppLogo } from './app-logo'
import { AppSidebar } from './app-sidebar'
import { Button, buttonVariants } from './ui/button'
import { appConfig, baseUrl } from '@/config/app'
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar'
import { AppNavbar } from './app-navbar'


export function AppHeader() {
    return (
        <header className="bg-background sticky top-0 z-50">
            <div className="w-full max-w-7xl mx-auto flex items-center h-14 px-4 md:px-8 border-b">
                <div className="flex items-center gap-2">
                    <AppSidebar />
                    <Link to="/">
                        <AppLogo />
                    </Link>
                </div>
                <div className="flex flex-1 justify-end items-center gap-3">
                    <AppNavbar />
                    <a
                        href={appConfig.github.url}
                        title={appConfig.github.title}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                            buttonVariants({ variant: "ghost", size: "icon" }),
                            "size-8"
                        )}
                    >
                        {/* GitHub icon */}
                    </a>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                className="relative h-8 w-8 rounded-full cursor-pointer"
                            >
                                <Avatar className="hidden md:h-8 md:w-8 md:flex">
                                    <AvatarImage
                                        src={baseUrl + "/avatars/lizardinteractive.png"}
                                        alt="lizardinteractive"
                                    />
                                    <AvatarFallback className="rounded-lg">SC</AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56" align="end" forceMount>
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">apache</p>
                                    <p className="text-xs leading-none text-muted-foreground">
                                        apache@mail.com
                                    </p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Log out</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    )
}