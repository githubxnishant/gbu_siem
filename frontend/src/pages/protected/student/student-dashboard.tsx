import StudentDashboardLayout from '@/components/student/dashboard'
import { AppShell } from '@/components/shared/app-shell'

const StudentDashboard = () => {
    const cookies = Object.fromEntries(document.cookie.split("; ").map(cookie => cookie.split("=")));
    const { role, id } = cookies;
    if (role !== "student" || !id) {
        window.location.href = "/";
        return null;
    }
    return (
        <AppShell>
            <StudentDashboardLayout />
        </AppShell>
    )
}

export default StudentDashboard