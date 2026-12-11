
import { useState } from "react";
import { useLocation } from "react-router-dom";

import {
    Sheet,
    SheetContent,
    SheetTitle,
} from "@/components/ui/sheet";

import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";
import { AppFooter } from "./app-footer";

interface AppShellProps {
    children: React.ReactNode;
    userName?: string;
    companyName?: string;
    footer?: React.ReactNode;
}

export function AppShell({
    children,
    userName,
    companyName,
    footer,
}: AppShellProps) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const location = useLocation();

    const toggleSidebar = () => {
        setCollapsed((prev) => !prev);
    };

    return (
        <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex h-full shrink-0 overflow-hidden">
                <AppSidebar
                    collapsed={collapsed}
                    onToggle={toggleSidebar}
                    activePath={location.pathname}
                />
            </aside>

            {/* Mobile Sidebar */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent
                    side="left"
                    className="h-dvh w-64 overflow-y-auto p-0"
                >
                    <SheetTitle className="sr-only">
                        Main navigation
                    </SheetTitle>

                    <AppSidebar
                        collapsed={false}
                        onToggle={() => { }}
                        activePath={location.pathname}
                        mobile
                        onNavigate={() => setMobileOpen(false)}
                    />
                </SheetContent>
            </Sheet>

            {/* Main Application Layout */}
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">

                {/* Fixed Header */}
                <header className="z-20 w-full shrink-0">
                    <AppHeader
                        onToggleSidebar={toggleSidebar}
                        onOpenMobileSidebar={() => setMobileOpen(true)}
                        userName={userName}
                    />
                </header>

                {/* Independently Scrollable Main Content */}
                <main
                    className="
            min-h-0
            min-w-0
            flex-1
            overflow-y-auto
            overflow-x-hidden
            overscroll-contain
            p-4
            sm:p-5
            lg:p-6
            bg-muted
          "
                >
                    <div className="mx-auto w-full max-w-screen-2xl">
                        {children}
                    </div>
                </main>

                {/* Fixed Footer */}
                <footer className="z-20 w-full shrink-0">
                    <AppFooter companyName={companyName}>
                        {footer}
                    </AppFooter>
                </footer>

            </div>
        </div>
    );
}