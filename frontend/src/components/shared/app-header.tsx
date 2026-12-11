
import { Menu, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface AppHeaderProps {
    onToggleSidebar: () => void;
    onOpenMobileSidebar: () => void;
    userName?: string;
}

export function AppHeader({ onOpenMobileSidebar, userName = "Nishant Chauhan" }: AppHeaderProps) {
    const navigate = useNavigate();
    const handleLogout = () => {
        document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        document.cookie = "id=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
        navigate("/", { replace: true });
    };

    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background px-3 sm:px-5">
            <Button variant="ghost" size="icon" className="shrink-0 sm:hidden" onClick={onOpenMobileSidebar} aria-label="Open navigation">
                <Menu className="size-5" />
            </Button>

            <div className="flex w-full items-center justify-end gap-1 sm:gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg px-2 py-1.5 outline-none hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring">
                        <Avatar className="size-8">
                            <AvatarFallback>{document.cookie.split("; ").find(cookie => cookie.startsWith("role="))?.split("=")[1] !== 'student' ? document.cookie.split("; ").find(cookie => cookie.startsWith("role="))?.split("=")[1]?.charAt(0)?.toUpperCase() : "NC"}</AvatarFallback>
                        </Avatar>
                        <span className="hidden text-sm font-medium lg:block">{ document.cookie.split("; ").find(cookie => cookie.startsWith("role="))?.split("=")[1] === 'student' ? userName : document.cookie.split("; ").find(cookie => cookie.startsWith("role="))?.split("=")[1].toString().toLocaleUpperCase()}</span>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                            <LogOut className="mr-2 size-4" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
