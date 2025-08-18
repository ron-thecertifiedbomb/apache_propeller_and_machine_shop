import { baseUrl } from "@/config/app"
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
export function AppLogo() {
    return (
        <div className='flex items-center gap-2'>
          {/* <ModeToggle/> */}
            <Avatar className="hidden md:h-8 md:w-8 md:flex">
                <AvatarImage src={baseUrl + '/avatars/lizardinteractive.png'} alt='lizardinteractive' />
                <AvatarFallback className="rounded-lg">SC</AvatarFallback>
            </Avatar>
        </div>
    )
}