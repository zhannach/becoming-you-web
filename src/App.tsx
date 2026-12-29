import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { CheckoutProvider } from "@/contexts/CheckoutContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import AuthCallbackPage from "./pages/AuthCallbackPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import DiversityPage from "./pages/DiversityPage";
import CorporateWellnessPage from "./pages/CorporateWellnessPage";
import AccountPage from "./pages/AccountPage";
import JourneyPage from "./pages/JourneyPage";
import GuidesPage from "./pages/GuidesPage";
import TrackerPage from "./pages/TrackerPage";
import JoinPage from "./pages/JoinPage";
import BeyondRecoveryPage from "./pages/BeyondRecoveryPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AuthProvider>
          <CheckoutProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/tracker" element={<TrackerPage />} />
              <Route path="/beyond-recovery" element={<BeyondRecoveryPage />} />
              <Route path="/join" element={<JoinPage />} />
              <Route path="/practitioners" element={<Navigate to="/" replace />} />
              <Route path="/practitioner/:slug" element={<Navigate to="/" replace />} />
              <Route path="/studios" element={<Navigate to="/guides" replace />} />
              <Route path="/pricing" element={<Navigate to="/join" replace />} />
              <Route path="/new-members" element={<Navigate to="/beyond-recovery" replace />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/auth/callback" element={<AuthCallbackPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/diversity" element={<DiversityPage />} />
              <Route path="/corporate-wellness" element={<CorporateWellnessPage />} />
              <Route
                path="/account"
                element={
                  <ProtectedRoute>
                    <AccountPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </CheckoutProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
