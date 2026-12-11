import AdminDashboard from '@/components/admin/admin-dashboard'
import { AppShell } from '@/components/shared/app-shell'

const AdminLayout = () => {
  const cookies = Object.fromEntries(document.cookie.split("; ").map(cookie => cookie.split("=")));
  const { role, id } = cookies;
  if ((role !== "dean" && role !== "hod" && role !== "library" && role !== "admin") || !id) {
    window.location.href = "/";
    return null;
  }
  return (
    <AppShell>
      <AdminDashboard />
    </AppShell>
  )
}

export default AdminLayout