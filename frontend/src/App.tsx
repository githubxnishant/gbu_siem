import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import "./styles/globals.css";

import LandingPage from "./pages/public/landing-page";
import AdminAuth from "./pages/public/admin-auth";
import StudentFormPage from "./pages/protected/student/form-page";
import StudentDashboard from "./pages/protected/student/student-dashboard";
import StudentApplications from "./pages/protected/student/student-applications";
import ApplicationLayout from "./pages/protected/student/status-layout";
import AdminDashboard from "./pages/protected/admin/admin-dashboard";
import StudentSignup from "./pages/public/student-signup";
import StudentLogin from "./pages/public/student-login";
import StudentApplicationPreview from "./pages/protected/admin/student-application-preview";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/student/signup" element={<StudentSignup />} />
                <Route path="/student/login" element={<StudentLogin />} />
                <Route path="/admin/auth" element={<AdminAuth />} />

                {/* Protected */}

                {/* Student */}
                <Route path="/student/application/form" element={<StudentFormPage />} />
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/application" element={<StudentApplications />} />
                <Route path="/student/application/:id" element={<ApplicationLayout />} />

                {/* Admin */}
                <Route path="/private/dashboard" element={<AdminDashboard />} />
                <Route path="/private/application/:id" element={<StudentApplicationPreview />} />
            </Routes>

            <Toaster richColors position="top-center" expand={false} />
        </BrowserRouter >
    );
};

export default App;