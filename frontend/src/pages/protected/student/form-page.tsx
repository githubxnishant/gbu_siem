import { AppShell } from '@/components/shared/app-shell'
import StudentForm from '@/components/student/application-form'

const StudentFormPage = () => {
    const cookies = Object.fromEntries(document.cookie.split("; ").map(cookie => cookie.split("=")));
    const { role, id } = cookies;
    if (role !== "student" || !id) {
        window.location.href = "/";
        return null;
    }
    return (
        <AppShell>
            <StudentForm />
        </AppShell>
    )
}

export default StudentFormPage