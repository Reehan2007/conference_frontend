import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import DashboardLayout from "@/layouts/DashboardLayout";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import ManagePapers from "@/pages/admin/ManagePapers";
import AssignReviewers from "@/pages/admin/AssignReviewers";
import ManageSchedule from "@/pages/admin/ManageSchedule";
import UserDashboard from "@/pages/user/UserDashboard";
import SubmitPaper from "@/pages/user/SubmitPaper";
import MySubmissions from "@/pages/user/MySubmissions";
import Conferences from "@/pages/user/Conferences";
import ViewSchedule from "@/pages/user/ViewSchedule";
import ReviewerDashboard from "@/pages/reviewer/ReviewerDashboard";
import ReviewPapers from "@/pages/reviewer/ReviewPapers";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AuthRoute({ children }) {
  const { user } = useAuth();
  if (user) {
    const path = user.role === "admin" ? "/admin" : user.role === "reviewer" ? "/reviewer" : "/dashboard";
    return <Navigate to={path} replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
      <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />

      <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="papers" element={<ManagePapers />} />
        <Route path="reviewers" element={<AssignReviewers />} />
        <Route path="schedule" element={<ManageSchedule />} />
      </Route>

      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["user"]}><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<UserDashboard />} />
        <Route path="submit" element={<SubmitPaper />} />
        <Route path="submissions" element={<MySubmissions />} />
        <Route path="conferences" element={<Conferences />} />
        <Route path="schedule" element={<ViewSchedule />} />
      </Route>

      <Route path="/reviewer" element={<ProtectedRoute allowedRoles={["reviewer"]}><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<ReviewerDashboard />} />
        <Route path="papers" element={<ReviewPapers />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </TooltipProvider>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
