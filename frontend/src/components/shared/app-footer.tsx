interface AppFooterProps {
    companyName?: string;
    children?: React.ReactNode;
}

export function AppFooter({
    companyName = "Gautam Buddha University",
    children,
}: AppFooterProps) {
    return (
        <footer className="mt-auto flex min-h-12 flex-col items-center justify-between gap-2 border-t bg-background px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:px-6">
            <p>
                © {new Date().getFullYear()} {companyName}. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
                {children || (
                    <>
                    <p>Developed by <a href="https://linktr.ee/nishant.chauhan" target="_blank" rel="noopener noreferrer">
                        Nishant Chauhan
                    </a></p>
                    </>
                )}
            </div>
        </footer>
    );
}