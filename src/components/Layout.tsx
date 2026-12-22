import { cn } from '../lib/utils';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title = 'MAISTOP' }) => {
  const { user } = useAuth();

  return (
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} | MAISTOP</title>
        <link rel="stylesheet" href="/assets/css/main.css" />
        <link rel="icon" href="/assets/icons/favicon.ico" />
      </head>
      <body className="font-sans antialiased bg-white text-dark">
        <nav className="border-b border-gray-200 bg-white shadow-sm">
          <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="20" height="20" rx="2" ry="2"/>
                <path d="M12 8v8M3 9h21M9 21H15"/>
              </svg>
              <span className="text-xl font-bold text-dark">MAISTOP</span>
            </a>
            
            {/* Auth buttons or user menu */}
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  {user.role === 'cliente' ? 'Olá, ' + user.name : ''}
                </span>
                <button
                  onClick={() => user?.role === 'admin' ? window.location.href='/admin' : ''}
                  className="hidden sm:block text-sm text-gray-600 hover:text-primary"
                >
                  Área {user.role === 'admin' ? 'Admin' : ''}
                </button>
                <button
                  onClick={user.logout}
                  className="hidden sm:block text-sm text-gray-600 hover:text-danger"
                >
                  Sair
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => alert('Login para cliente')}
                  className="text-sm text-primary hover:underline"
                >
                  Cliente
                </button>
                <button
                  onClick={() => alert('Login para lojista')}
                  className="text-sm text-primary hover:underline"
                >
                  Lojista
                </button>
                <button
                  onClick={() => alert('Login para entregador')}
                  className="text-sm text-primary hover:underline"
                >
                  Entregador
                </button>
                <button
                  onClick={() => alert('Login para motorista')}
                  className="text-sm text-primary hover:underline"
                >
                  Motorista
                </button>
              </div>
            )}
          </div>
        </nav>

        <main className="max-w-[1600px] mx-auto p-6">
          {children}
        </main>

        <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
          <p>MAISTOP © 2024. Todos os direitos reservados.</p>
        </footer>
      </body>
    </html>
  );
};