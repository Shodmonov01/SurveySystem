import { useLocation, useNavigate } from 'react-router-dom'
import { BarChart3Icon, ClipboardIcon, ListIcon, Settings2Icon, ZapIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { UserProfile } from '@/components/user-profile'

interface SidebarItemProps {
    href: string
    icon: React.ReactNode
    title: string
    isActive?: boolean
    onClick?: () => void
}

function SidebarItem({ icon, title, isActive, onClick }: SidebarItemProps) {
    return (
        <Button
            variant='secondary'
            className={cn(
                'flex w-[85%] items-center gap-3 rounded-none px-4 py-2 font-normal bg-white justify-start outline-none shadow-none mx-4',
                isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
            onClick={onClick}
        >
            {icon}
            <span className='text-sm flex-1 text-left'>{title}</span> {/* Добавлены flex-1 и text-left */}
        </Button>
    )
}

export function Sidebar() {
    const location = useLocation()
    const navigate = useNavigate()
    const pathname = location.pathname

    const routes = [
        {
            href: '/',
            title: 'Dashboard',
            icon: <BarChart3Icon className='h-4 w-4' />
        },
        {
            href: '/surveys',
            title: 'Surveys',
            icon: <ClipboardIcon className='h-4 w-4' />
        },
        {
            href: '/triggers',
            title: 'Triggers',
            icon: <ZapIcon className='h-4 w-4' />
        },
        {
            href: '/cases',
            title: 'Cases',
            icon: <ListIcon className='h-4 w-4' />
        },
        {
            href: '/admin',
            title: 'Admin',
            icon: <Settings2Icon className='h-4 w-4' />
        }
    ]

    return (
        <div className='flex h-full w-[250px] flex-col border-r bg-white'>
            <div className='flex h-16 items-center border-b px-4'>
                <h1 className='text-2xl font-bold text-blue-600'>Survey Master</h1>
            </div>
            <ScrollArea className='flex-1'>
                <nav className='flex flex-col py-2'>
                    {routes.map(route => (
                        <SidebarItem
                            key={route.href}
                            href={route.href}
                            icon={route.icon}
                            title={route.title}
                            isActive={pathname === route.href}
                            onClick={() => navigate(route.href)}
                        />
                    ))}
                </nav>
            </ScrollArea>
            <div className='mt-auto border-t p-2'>
                <UserProfile />
            </div>
        </div>
    )
}
