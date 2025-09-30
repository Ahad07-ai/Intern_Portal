import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import StudentDashboard from "./pages/student/Dashboard";
import Placeholder from "./pages/Placeholder";
import OpportunitiesBoard from "./pages/opportunities/Board";
import MentorDashboard from "./pages/mentor/Dashboard";
import PlacementDashboard from "./pages/placement/Dashboard";
import RecruiterDashboard from "./pages/recruiter/Dashboard";
import CalendarPage from "./pages/calendar/Calendar";
import NotificationsCenter from "./pages/notifications/Center";
import LoginPage from "./pages/auth/Login";
import SignupPage from "./pages/auth/Signup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/profile" element={<Placeholder />} />
            <Route path="/opportunities" element={<OpportunitiesBoard />} />
            <Route path="/mentor/dashboard" element={<MentorDashboard />} />
            <Route path="/placement/dashboard" element={<PlacementDashboard />} />
            <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="/notifications" element={<NotificationsCenter />} />
            <Route path="/calendar" element={<CalendarPage />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
