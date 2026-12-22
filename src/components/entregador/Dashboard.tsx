import { useEffect } from 'react'
import { useSupabase } from '../lib/supabase'

export const EntregadorDashboard = () => {
  const { data, error } = useSupabase()
  
  useEffect(() => {
    if (error) console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard do Entregador
          </h1>
          <p className="text-gray-600 mt-2">
            Gerencie suas entregas e visualize rotas.
          </p>
        </header>
        
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
            {error.message}
          </div>
        )}
        
        <div className="grid gap-6">
          {/* Active Orders */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              📦 Entregas Ativas
            </h3>
            <p className="text-gray-600">
              {data?.active_deliveries?.length || 0} entregas ativas
            </p>
            <button
              className="mt-4 w-full py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Ver detalhes
            </button>
          </div>
          
          {/* Earnings */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              💰 Rendimentos
            </h3>
            <p className="text-gray-600">
              Total ganho este mês
            </p>
            <div className="text-3xl font-bold text-primary-600">
              R$ 0,00
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}