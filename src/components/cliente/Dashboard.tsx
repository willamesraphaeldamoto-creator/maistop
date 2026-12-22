import { useEffect } from 'react'
import { useSupabase } from '../lib/supabase'

export const ClienteDashboard = () => {
  const { data, error } = useSupabase()
  
  useEffect(() => {
    if (error) console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard do Cliente
          </h1>
          <p className="text-gray-600 mt-2">
            Olá! Gerencie suas entregas e corridas aqui.
          </p>
        </header>
        
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
            {error.message}
          </div>
        )}
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* Delivery Section */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              🚚 Minhas Entregas
            </h3>
            <p className="text-gray-600">
              Acompanhe status das suas encomendas em tempo real.
            </p>
            <button
              className="mt-4 w-full py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Fazer nova entrega
            </button>
          </div>
          
          {/* Ride Section */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              🚗 Minhas Corridas
            </h3>
            <p className="text-gray-600">
              Solicite corridas e acompanhe o motorista em tempo real.
            </p>
            <button
              className="mt-4 w-full py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Solicitar corrida
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}