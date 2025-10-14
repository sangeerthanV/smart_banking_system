import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CustomerProvider } from "@/context/CustomerContext.jsx";
import { GuarantorProvider } from "@/context/GuarantorContext.jsx";
import Index from "./pages/Index.jsx";
import NotFound from "./pages/NotFound.jsx";
import CustomerList from "./pages/customers/CustomerList.jsx";
import AddCustomer from "./pages/customers/AddCustomer.jsx";
import ViewCustomer from "./pages/customers/ViewCustomer.jsx";
import EditCustomer from "./pages/customers/EditCustomer.jsx";
import GuarantorList from "./pages/guarantors/GuarantorList.jsx";
import AddGuarantor from "./pages/guarantors/AddGuarantor.jsx";
import ViewGuarantor from "./pages/guarantors/ViewGuarantor.jsx";
import EditGuarantor from "./pages/guarantors/EditGuarantor.jsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CustomerProvider>
        <GuarantorProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/customers" element={<CustomerList />} />
              <Route path="/customers/add" element={<AddCustomer />} />
              <Route path="/customers/view/:id" element={<ViewCustomer />} />
              <Route path="/customers/edit/:id" element={<EditCustomer />} />
              <Route path="/guarantors" element={<GuarantorList />} />
              <Route path="/guarantors/add" element={<AddGuarantor />} />
              <Route path="/guarantors/view/:id" element={<ViewGuarantor />} />
              <Route path="/guarantors/edit/:id" element={<EditGuarantor />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </GuarantorProvider>
      </CustomerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
