import { lazy, Suspense } from 'react';
import { Toaster } from "@/components/ui/toaster"
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiesPolicy from './pages/CookiesPolicy';
import LegalNotice from './pages/LegalNotice';
import Terms from './pages/Terms';

// El panel de administración (y con él jsPDF) solo se descarga cuando un
// administrador entra en /admin: los visitantes de la web pública no lo cargan.
const AdminAccess = lazy(() => import('./pages/AdminAccess'));
const Admin = lazy(() => import('./pages/Admin'));

const PageLoader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-background" role="status" aria-live="polite">
    <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
    <span className="sr-only">Cargando</span>
  </div>
);

function App() {
  return (
    <>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/acceso" element={<AdminAccess />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/politica-privacidad" element={<PrivacyPolicy />} />
            <Route path="/politica-cookies" element={<CookiesPolicy />} />
            <Route path="/aviso-legal" element={<LegalNotice />} />
            <Route path="/terminos" element={<Terms />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </Router>
      <Toaster />
    </>
  )
}

export default App
