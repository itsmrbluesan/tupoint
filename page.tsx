export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-2xl max-w-md w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          TuPointpe
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Que esperas para ser parte del cambio
        </p>
        
        <div className="space-y-3 mb-6">
          <div className="bg-blue-100 p-4 rounded-lg hover:bg-blue-200 transition cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <h3 className="font-semibold text-gray-800">Gasfitería</h3>
                <p className="text-xs text-gray-600">156 servicios disponibles</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-100 p-4 rounded-lg hover:bg-green-200 transition cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h3 className="font-semibold text-gray-800">Electricidad</h3>
                <p className="text-xs text-gray-600">203 servicios disponibles</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-100 p-4 rounded-lg hover:bg-orange-200 transition cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔨</span>
              <div>
                <h3 className="font-semibold text-gray-800">Albañilería</h3>
                <p className="text-xs text-gray-600">89 servicios disponibles</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-100 p-4 rounded-lg hover:bg-yellow-200 transition cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🪚</span>
              <div>
                <h3 className="font-semibold text-gray-800">Carpintería</h3>
                <p className="text-xs text-gray-600">124 servicios disponibles</p>
              </div>
            </div>
          </div>
        </div>
        
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md">
          Registrar mi empresa gratis
        </button>
        
        <p className="text-center text-xs text-gray-500 mt-4">
          ¿Ya tienes cuenta? <span className="text-blue-600 cursor-pointer hover:underline">Inicia sesión</span>
        </p>
      </div>
    </div>
  )
}