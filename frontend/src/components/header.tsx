import { User } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PageHeaderProps {
    title?: string
    userName?: string
}

export function PageHeader({ title = 'Admin Panel', userName = 'User' }: PageHeaderProps) {
    return (
        <header className='sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-6'>
            <h1 className='text-xl font-semibold'>{title}</h1>

            <div className='flex items-center gap-4'>
                <Button variant='ghost' size='sm' className='flex items-center gap-2'>
                    <User className='h-4 w-4' />
                    <span>{userName}</span>
                </Button>
            </div>
        </header>
    )
}
