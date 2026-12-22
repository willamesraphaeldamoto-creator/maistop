import { cn } from "./lib/utils";
import { Layout, type LayoutProps } from "./components/Layout";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useSupabase } from "./lib/supabase";
import { ClienteDashboard } from "./components/cliente/Dashboard";
import { LojistaDashboard } from "./components/lojista/Dashboard";
import { EntregadorDashboard } from "./components/entregador/Dashboard";
import { LoginForm } from "./components/auth/LoginForm";
import { RegisterForm } from "./components/auth/RegisterForm";

export const App = () => {
  const { user, session, supabase } = useSupabase();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine user role and redirect accordingly
  useEffect(() => {
    if (user) {
      // Check user role and redirect to appropriate dashboard
      const checkRole = async () => {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('role')
          .eq('user_id', user.id)
          .single();

        if (profile?.role === 'cliente') {
          navigate('/cliente');
        } else if (profile?.role === 'lojista') {
          navigate('/lojista');
        } else if (profile?.role === 'entregador') {
          navigate('/entregador');
        } else if (profile?.role === 'motorista') {
          navigate('/motorista');
        } else if (profile?.role === 'admin') {
          navigate('/admin');
        }
      };
      checkRole();
    }
  }, [user, navigate, supabase]);

  // Handle auth routes - show login/register if not authenticated
  if (!user && location.pathname !== '/login' && location.pathname !== '/register') {
    return (
      <Layout
        title="MAISTOP - Login"
        showNavbar={false}
        showFooter={false}
      >
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Bem-vindo ao MAISTOP</h1>
            <p className="text-gray-600 mb-8">Sua plataforma integrada de delivery e taxi</p>
            
            <div className="space-y-4">
              <button
                onClick={() => navigate('/login')}
                className="w-full py-3 px-6 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="w-full py-3 px-6 bg-secondary-600 text-white rounded-xl hover:bg-secondary-700 transition-colors font-medium"
              >
                Cadastro
              </button>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  if (!user && (location.pathname === '/login' || location.pathname === '/register')) {
    return (
      <Layout
        title="MAISTOP - Auth"
        showNavbar={false}
        showFooter={false}
      >
        <div className="min-h-screen flex items-center justify-center">
          {location.pathname === '/login' ? (
            <LoginForm navigate={navigate} />
          ) : (
            <RegisterForm navigate={navigate} />
          )}
        </div>
      </Layout>
    )
  }

  // Authenticated user - show appropriate dashboard based on role
  let dashboardComponent = null;
  let routePath = '/cliente';

  if (user) {
    const roleMap: Record<string, string> = {
      cliente: '/cliente',
      lojista: '/lojista',
      entregador: '/entregador',
      motorista: '/motorista',
      admin: '/admin',
    };

    routePath = roleMap[user.role] || '/cliente';
  }

  switch (routePath) {
    case '/cliente':
      dashboardComponent = <ClienteDashboard />;
      break;
    case '/lojista':
      dashboardComponent = <LojistaDashboard />;
      break;
    case '/entregador':
      dashboardComponent = <EntregadorDashboard />;
      break;
    case '/motorista':
      dashboardComponent = <EntregadorDashboard />;
      break;
    case '/admin':
      dashboardComponent = <div className="p-8"><h1>Painel Admin</h1></div>;
      break;
    default:
      dashboardComponent = <ClienteDashboard />;
  }

  return (
    <Layout
      title="MAISTOP"
      showNavbar={true}
      showFooter={true}
    >
      <Routes>
        <Route path="/" element={<dashboardComponent />} />
        <Route path="/login" element={
          <Layout title="MAISTOP - Login" showNavbar={false} showFooter={false}>
            <LoginForm navigate={navigate} />
          </Layout>
        } />
        <Route path="/register" element={
          <Layout title="MAISTOP - Registro" showNavbar={false} showFooter={false}>
            <RegisterForm navigate={navigate} />
          </Layout>
        } />
        <Route path="/delivery" element={
          <Layout title="MAISTOP - Delivery" showNavbar={true} showFooter={true}>
            <ClienteDashboard />
          </Layout>
        } />
        <Route path="/taxi" element={
          <Layout title="MAISTOP - Taxi" showNavbar={true} showFooter={true}>
            <EntregadorDashboard />
          </Layout>
        } />
      </Routes>
    </Layout>
  )
}