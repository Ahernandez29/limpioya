import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";
import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import DashboardPage from "@/pages/dashboard-page";
import ServicesPage from "@/pages/services-page";
import PricingPage from "@/pages/pricing-page";
import BookingPage from "@/pages/booking-page";
import ProfilePage from "@/pages/profile-page";
import SupportPage from "@/pages/support-page";
import PaymentPage from "@/pages/payment-page";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/servicios" component={ServicesPage} />
      <Route path="/precios" component={PricingPage} />
      <Route path="/reservar" component={BookingPage} />
      <Route path="/perfil" component={ProfilePage} />
      <Route path="/soporte" component={SupportPage} />
      <Route path="/pagos" component={PaymentPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Router />
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
