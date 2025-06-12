import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function UserProfile() {
  return (
    <div className="flex items-center gap-2 px-2 py-1">
      <Avatar className="h-8 w-8">
        <AvatarImage src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg" />
        <AvatarFallback>EW</AvatarFallback>
      </Avatar>
      <div className="flex flex-col overflow-hidden">
        <p className="truncate text-xs font-medium">Emma Wilson</p>
        <p className="truncate text-xs text-muted-foreground">Admin</p>
      </div>
    </div>
  );
}