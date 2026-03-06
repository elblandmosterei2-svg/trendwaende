import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import Home from "./pages/Home";
import Konfigurator from "./pages/Konfigurator";
import Warenkorb from "./pages/Warenkorb";
import Checkout from "./pages/Checkout";
import Bestellbestaetigung from "./pages/Bestellbestaetigung";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/konfigurator" component={Konfigurator} />
      <Route path="/warenkorb" component={Warenkorb} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/bestellung-bestaetigt" component={Bestellbestaetigung} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
