'use client';

interface ActivityCardProps {
  activityType: string;
  goal: string;
  progress: number; // Porcentaje de 0 a 100
}

export default function ActivityCard({ activityType, goal, progress }: ActivityCardProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-2">
      <div className="flex items-center space-x-2">
        {/* Icono de zapatilla de running con emoji */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl">👟</span>
          </div>
        </div>

        {/* Contenido de la actividad */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-white font-semibold text-lg">
              {activityType}
            </h3>
            <div className="text-right">
              <div className="text-gray-300 text-sm">
                {goal}
              </div>
            </div>
          </div>

          {/* Barra de progreso */}
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
