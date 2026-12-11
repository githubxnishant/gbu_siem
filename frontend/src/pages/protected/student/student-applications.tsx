import { AppShell } from "@/components/shared/app-shell";
import StudentForms from "@/components/student/student-forms";

export default function StudentApplications() {
    const cookies = Object.fromEntries(document.cookie.split("; ").map(cookie => cookie.split("=")));
    const { role, id } = cookies;
    if (role !== "student" || !id) {
        window.location.href = "/";
        return null;
    }
    return (
        <AppShell>
            <StudentForms userName="NISHANT CHAUHAN" />
        </AppShell>

    );
}