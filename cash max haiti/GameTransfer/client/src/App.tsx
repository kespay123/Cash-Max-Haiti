import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/language-context";
import HomePage from "@/pages/home";
import GamingPage from "@/pages/gaming";
import ExchangePage from "@/pages/exchange";
import TransferPage from "@/pages/transfer";
import HistoryPage from "@/pages/history";
import AdminPage from "@/pages/admin";
import WesternUnionPage from "@/pages/western-union";
import MoneyGramPage from "@/pages/moneygram";
import CamTransferPage from "@/pages/cam-transfer";
import RiaTransferPage from "@/pages/ria-transfer";
import ZellePage from "@/pages/zelle";
import PayPalTransferPage from "@/pages/paypal-transfer";
import WisePage from "@/pages/wise";
import ContactPage from "@/pages/contact";
import ProfilePage from "@/pages/profile";
import RegisterPage from "@/pages/register";
import PhoneVerificationPage from "@/pages/phone-verification";
import Header from "@/components/Header";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/gaming" component={GamingPage} />
          <Route path="/exchange" component={ExchangePage} />
          <Route path="/transfer" component={TransferPage} />
          <Route path="/transfer/western-union" component={WesternUnionPage} />
          <Route path="/transfer/moneygram" component={MoneyGramPage} />
          <Route path="/transfer/cam-transfer" component={CamTransferPage} />
          <Route path="/transfer/ria-transfer" component={RiaTransferPage} />
          <Route path="/transfer/zelle" component={ZellePage} />
          <Route path="/transfer/paypal" component={PayPalTransferPage} />
          <Route path="/transfer/wise" component={WisePage} />
          <Route path="/history" component={HistoryPage} />
          <Route path="/profile" component={ProfilePage} />
          <Route path="/register" component={RegisterPage} />
          <Route path="/phone-verification" component={PhoneVerificationPage} />
          <Route path="/admin" component={AdminPage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
