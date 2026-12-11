import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, LayoutDashboard, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import logo from "/gbu_logo.png";

const studentNavItems = [
    { title: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
    { title: "Applications", href: "/student/application", icon: FileText },
];

const privateNavItems = [
    { title: "Dashboard", href: "/private/dashboard", icon: LayoutDashboard },
];

interface AppSidebarProps {
    collapsed: boolean;
    onToggle: () => void;
    onNavigate?: () => void;
    activePath: string;
    mobile?: boolean;
}

export function AppSidebar({ collapsed, onToggle, onNavigate, activePath, mobile = false }: AppSidebarProps) {
    const isCollapsed = mobile ? false : collapsed;
    const role = document.cookie.split("; ").find(cookie => cookie.startsWith("role="))?.split("=")[1];
    const navItems = role === "student" ? studentNavItems : privateNavItems;

    return (
        <aside className={`flex h-full flex-col border-r border-border bg-background transition-all duration-300 ${isCollapsed ? "w-[72px]" : "w-64"}`}>
            <div className="flex h-14 items-center justify-between px-4">
                {!isCollapsed && (
                    <Link to={role === "student" ? "/student/dashboard" : "/private/dashboard"} className="flex items-center gap-2 font-semibold">
                        <img src={logo} alt="GBU Logo" className="size-7 rounded-full object-contain" />
                        <span className="text-sm">SIEM Portal</span>
                    </Link>
                )}
                {!mobile && (
                    <Button variant="ghost" size="icon" onClick={onToggle} className="shrink-0" aria-label="Toggle sidebar">
                        {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
                    </Button>
                )}
            </div>
            <Separator />
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activePath === item.href || activePath.startsWith(`${item.href}/`);

                    return (
                        <Link key={item.href} to={item.href} onClick={onNavigate} title={isCollapsed ? item.title : undefined} className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors ${active ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-primary/5 hover:text-primary"} ${isCollapsed ? "justify-center px-0" : ""}`}>
                            <Icon className="size-4 shrink-0" />
                            {!isCollapsed && <span className="truncate">{item.title}</span>}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-3 md:hidden">
                <Separator className="mb-3" />
                {!isCollapsed && <p className="px-2 text-xs text-muted-foreground">© 2026 My Application</p>}
            </div>
        </aside>
    );
}