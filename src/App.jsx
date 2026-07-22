import React, { Suspense, lazy } from 'react';
import { FaSearch } from 'react-icons/fa';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LangProvider } from './context/LangContext';
import { SettingsProvider } from './context/SettingsContext';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import { AdminNavProvider } from './context/AdminNavContext';
import PrivateRoute from './components/PrivateRoute';
import AdminPrivateRoute from './components/AdminPrivateRoute';
import usePageTracker from './utils/usePageTracker';
import PushNotifBanner from './components/PushNotifBanner';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import PageLoader from './components/PageLoader';

// Eagerly loaded — most-visited routes
import Home  from './pages/Home';
import Jobs  from './pages/Jobs';
import Login from './pages/Login';

// Lazily loaded — only downloaded when needed
const Register          = lazy(() => import('./pages/Register'));
const JobDetail         = lazy(() => import('./pages/JobDetail'));
const Districts         = lazy(() => import('./pages/Districts'));
const SeekerDashboard   = lazy(() => import('./pages/SeekerDashboard'));
const EmployerDashboard = lazy(() => import('./pages/EmployerDashboard'));
const AdminDashboard    = lazy(() => import('./pages/AdminDashboard'));
const AdminLogin        = lazy(() => import('./pages/AdminLogin'));
const VerifyEmail       = lazy(() => import('./pages/VerifyEmail'));
const Profile           = lazy(() => import('./pages/Profile'));
const HowItWorks        = lazy(() => import('./pages/HowItWorks'));
const Blog              = lazy(() => import('./pages/Blog'));
const BlogDetail        = lazy(() => import('./pages/BlogDetail'));
const Contact           = lazy(() => import('./pages/Contact'));
const GoogleCallback    = lazy(() => import('./pages/GoogleCallback'));
const RoleSelect        = lazy(() => import('./pages/RoleSelect'));
const ResetPassword     = lazy(() => import('./pages/ResetPassword'));
const Companies         = lazy(() => import('./pages/Companies'));
const EmployerProfile   = lazy(() => import('./pages/EmployerProfile'));
const Pricing           = lazy(() => import('./pages/Pricing'));
const SeekerProfile     = lazy(() => import('./pages/SeekerProfile'));
const PaymentResult     = lazy(() => import('./pages/PaymentResult'));

// Helpers
function PageTracker() { usePageTracker(); return null; }

// Route বদলালে ErrorBoundary নিজে থেকেই reset হয় —
// এক page-এ সমস্যা হলে অন্য page-এ navigate করলে আর error আটকে থাকে না।
function RouteErrorBoundary({ children }) {
  const location = useLocation();
  return <ErrorBoundary resetKey={location.pathname}>{children}</ErrorBoundary>;
}

function NotFound() {
  return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4"><FaSearch className="inline align-[-2px]" /></div>
      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
      <a href="/" className="text-gray-900 hover:underline">Go Home</a>
    </div>
  );
}

// App
export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ScrollToTop />
      <PageTracker />
      <SettingsProvider>
      <LangProvider>
        <AuthProvider>
            <Routes>
              {/* ══════════════════════════════════════════════════════════════
                  ADMIN — সম্পূর্ণ আলাদা panel, public site layout থেকে independent
                  irooji.co/admin → AdminLayout (sidebar shell), AdminLogin standalone
                  ══════════════════════════════════════════════════════════════ */}
              <Route path="/admin/login" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminLogin />
                </Suspense>
              } />
              <Route path="/admin" element={
                <AdminPrivateRoute>
                  <AdminNavProvider>
                    <AdminLayout>
                      <Suspense fallback={<PageLoader />}>
                        <AdminDashboard />
                      </Suspense>
                    </AdminLayout>
                  </AdminNavProvider>
                </AdminPrivateRoute>
              } />

              {/* ══════════════════════════════════════════════════════════════
                  PUBLIC / USER SITE — MainLayout (Navbar, Footer, Chatbot)-এ wrap
                  Suspense এখানে ভিতরে বসানো, যাতে lazy page load হওয়ার সময়
                  Navbar/Footer mounted থাকে আর শুধু content অংশে loader দেখায়
                  ══════════════════════════════════════════════════════════════ */}
              <Route path="*" element={
                <MainLayout>
                  <PushNotifBanner />
                  <RouteErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                    <Routes>
                      {/* Public */}
                      <Route path="/"              element={<Home />} />
                      <Route path="/login"         element={<Login />} />
                      <Route path="/register"      element={<Register />} />
                      <Route path="/jobs"          element={<Jobs />} />
                      <Route path="/employer/:id"  element={<EmployerProfile />} />
                      <Route path="/jobs/:id"      element={<JobDetail />} />
                      <Route path="/districts"     element={<Districts />} />
                      <Route path="/companies"     element={<Companies />} />
                      <Route path="/how-it-works"  element={<HowItWorks />} />
                      <Route path="/blog"          element={<Blog />} />
                      <Route path="/blog/:slug"    element={<BlogDetail />} />
                      <Route path="/contact"       element={<Contact />} />
                      <Route path="/verify-email"  element={<VerifyEmail />} />

                      {/* Auth */}
                      <Route path="/auth/google/callback" element={<GoogleCallback />} />
                      {/* Single Account: role bachai নেই — পুরনো link এলে dashboard-এ */}
                      <Route path="/select-role"   element={<Navigate to="/dashboard" replace />} />
                      <Route path="/reset-password" element={<ResetPassword />} />

                      {/* Protected */}
                      <Route path="/profile" element={
                        <PrivateRoute roles={['seeker', 'employer', 'admin']}>
                          <Profile />
                        </PrivateRoute>
                      } />
                      {/* Single Account System: এক dashboard-এই সব — খোঁজা ও পোস্ট */}
                      <Route path="/dashboard" element={
                        <PrivateRoute roles={['seeker', 'employer']}>
                          <SeekerDashboard />
                        </PrivateRoute>
                      } />
                      <Route path="/employer" element={
                        <PrivateRoute roles={['seeker', 'employer']}>
                          <EmployerDashboard />
                        </PrivateRoute>
                      } />

                      <Route path="/pricing"     element={<Pricing />} />
                      <Route path="/seeker/:id"  element={<SeekerProfile />} />
                      <Route path="/payment/success" element={<PaymentResult outcome="success" />} />
                      <Route path="/payment/fail"    element={<PaymentResult outcome="fail" />} />
                      <Route path="*"            element={<NotFound />} />
                    </Routes>
                  </Suspense>
                  </RouteErrorBoundary>
                </MainLayout>
              } />
            </Routes>
        </AuthProvider>
      </LangProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}
