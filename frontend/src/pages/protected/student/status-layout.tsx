import { AppShell } from "@/components/shared/app-shell";
import ApplicationStatus from "@/components/student/application-status";

export default function ApplicationLayout() {
    const cookies = Object.fromEntries(document.cookie.split("; ").map(cookie => cookie.split("=")));
    const { role, id } = cookies;
    if (role !== "student" || !id) {
        window.location.href = "/";
        return null;
    }
    return (
        <AppShell>
            <ApplicationStatus />
        </AppShell>
    );
}
