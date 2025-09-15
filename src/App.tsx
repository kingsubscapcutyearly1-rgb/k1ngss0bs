import React from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { CartProvider } from '@/context/CartContext';
import { CompareProvider } from '@/context/CompareContext';
import { ErrorProvider } from '@/context/ErrorContext';
import Header from './components/Header';
import Footer from './components/Footer';
import { Suspense } from 'react';

// Lazy load pages for code splitting
const Home = React.lazy(() => import('./pages/Home'));
const Tools = React.lazy(() => import('./pages/Tools'));
const About = React.lazy(() => import('./pages/About'));
const WhyUs = React.lazy(() => import('./pages/WhyUs'));
const Compare = React.lazy(() => import('./pages/Compare'));
const Testimonials = React.lazy(() => import('./pages/Testimonials'));
const NotFound = React.lazy(() => import('./pages/NotFound'));
const AllProducts = React.lazy(() => import("./pages/AllProducts"));
const ProductDetail = React.lazy(() => import("./pages/ProductDetail"));

// Additional pages
const Blog = React.lazy(() => import('./pages/Blog'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const RefundPolicy = React.lazy(() => import('./pages/RefundPolicy'));
const DMCA = React.lazy(() => import('./pages/DMCA'));
const Admin = React.lazy(() => import('./pages/Admin'));
const AdminLogin = React.lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
const ProductController = React.lazy(() => import('./pages/ProductController'));
const Contact = React.lazy(() => import('./pages/Contact'));
const TermsConditions = React.lazy(() => import('./pages/TermsConditions'));
const PurchaseNotifications = React.lazy(() => import('./components/PurchaseNotifications'));
const FloatingElements = React.lazy(() => import('./components/FloatingElements'));
const FloatingCart = React.lazy(() => import('./components/FloatingCart'));
const ProductDashboard = React.lazy(() => import('./pages/ProductDashboard'));

// Loading component for suspense
const LoadingComponent = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ErrorProvider>
      <CurrencyProvider>
        <CartProvider>
          <CompareProvider>
            <TooltipProvider>
              <Toaster />
              <BrowserRouter>
                <div className="min-h-screen flex flex-col">
                  <Header />
                  <main className="flex-1">
                    <Suspense fallback={<LoadingComponent />}>
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/tools" element={<Tools />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/why-us" element={<WhyUs />} />
                        <Route path="/compare" element={<Compare />} />
                        <Route path="/testimonials" element={<Testimonials />} />
                        <Route path="/products" element={<AllProducts />} />
                        <Route path="/product/:id" element={<ProductDetail />} />
                        
                        {/* Additional routes */}
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/terms-conditions" element={<TermsConditions />} />
                        <Route path="/refund-policy" element={<RefundPolicy />} />
                        <Route path="/dmca" element={<DMCA />} />
                        <Route path="/admin" element={<Admin />} />
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/product-controller" element={<ProductController />} />
                        <Route path="/productcontroller" element={<ProductController />} />
                        <Route path="/productdashboard" element={<ProductDashboard />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </main>
                  <Suspense fallback={<div></div>}>
                    <Footer />
                    <PurchaseNotifications />
                    <FloatingElements />
                    <FloatingCart />
                  </Suspense>
                </div>
              </BrowserRouter>
            </TooltipProvider>
          </CompareProvider>
        </CartProvider>
      </CurrencyProvider>
    </ErrorProvider>
  </QueryClientProvider>
);

export default App;