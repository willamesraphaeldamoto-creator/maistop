import { useEffect } from 'react'
import { useSupabase } from '../lib/supabase'

export const LojistaDashboard = () => {
  const { data, error } = useSupabase()
  
  useEffect(() => {
    if (error) console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard do Lojista
          </h1>
          <p className="text-gray-600 mt-2">
            Gerencie seus produtos e pedidos.
          </p>
        </header>
        
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
            {error.message}
          </div>
        )}
        
        <div className="grid gap-6">
          {/* Products */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              📦 Produtos Cadastrados
            </h3>
            <p className="text-gray-600">
              {data?.products?.length || 0} produtos ativos
            </p>
            <button
              className="mt-4 w-full py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Adicionar novo produto
            </button>
          </div>
          
          {/* Orders */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              📋 Pedidos Recebidos
            </h3>
            <p className="text-gray-600">
              {data?.orders?.length || 0} pedidos pendentes
            </p>
            <button
              className="mt-4 w-full py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Ver pedidos
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}