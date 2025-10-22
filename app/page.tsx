'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

// Importar componentes dinámicamente para evitar problemas de SSR
const MapComponent = dynamic(() => import('./components/MapComponent'), {
  ssr: false,
  loading: () => <div className="w-full h-64 bg-gray-200 rounded-xl animate-pulse"></div>
});

const ActivityCard = dynamic(() => import('./components/ActivityCard'), {
  ssr: false
});

const StatsCard = dynamic(() => import('./components/StatsCard'), {
  ssr: false
});

export default function Home() {
  const [currentActivity] = useState({
    type: 'Running',
    goal: '3000 meters per day',
    progress: 68, // 68% del objetivo
    distance: '2.03',
    time: '15',
    calories: '75'
  });

  return (
    <div className="fitness-bg min-h-screen flex flex-col">
      {/* Header con botón de regreso */}
      <div className="p-4">
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
          <span className="text-xl">⬅️</span>
        </button>
      </div>

      {/* Contenedor principal blanco centrado */}
      <div className="flex justify-center px-6 pb-4">
        <div className="w-full max-w-xs bg-white rounded-2xl shadow-2xl p-4">
          {/* Sección del mapa */}
          <div className="relative mb-3">
            <div className="h-60 bg-white rounded-xl overflow-hidden shadow-lg">
              <MapComponent />
            </div>
            
            {/* Badge de distancia en la esquina inferior izquierda */}
            <div className="absolute bottom-3 left-3 bg-yellow-400 text-gray-800 px-2 py-1 rounded-lg font-semibold text-sm flex items-center gap-1">
              <span>📏</span>
              {currentActivity.distance} Km
            </div>
          </div>

          {/* Tarjeta de estado de actividad */}
          <div className="mb-3">
            <ActivityCard 
              activityType={currentActivity.type}
              goal={currentActivity.goal}
              progress={currentActivity.progress}
            />
          </div>

          {/* Tarjeta de estadísticas diarias */}
          <div>
            <StatsCard 
              distance={currentActivity.distance}
              time={currentActivity.time}
              calories={currentActivity.calories}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
