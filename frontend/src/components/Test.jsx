import React from 'react';

function Test() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-green-600 mb-4">🎉 Frontend Funcionando</h1>
        <p className="text-gray-600">Si ves esto, React está funcionando correctamente.</p>
        <div className="mt-4 p-4 bg-blue-50 rounded">
          <h3 className="font-semibold text-blue-800">Estado:</h3>
          <ul className="mt-2 text-sm text-blue-700">
            <li>✅ React cargado</li>
            <li>✅ Tailwind CSS funcionando</li>
            <li>✅ Componentes renderizando</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Test;