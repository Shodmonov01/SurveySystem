import { cn } from '@/lib/utils'

interface PageHeaderProps {
    heading: string
    text?: string
    className?: string
    children?: React.ReactNode
    actions?: React.ReactNode
}

export function PageHeader({ heading, text, className, children, actions }: PageHeaderProps) {
    return (
        <div className={cn('flex items-center justify-between', className)}>
            <div className='grid gap-1'>
                <h1 className='text-xl font-semibold tracking-tight'>{heading}</h1>
                {text && <p className='text-sm text-muted-foreground'>{text}</p>}
                {children}
            </div>
            {actions && <div className='flex items-center gap-2'>{actions}</div>}
        </div>
    )
}
