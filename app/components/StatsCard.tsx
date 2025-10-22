'use client';

interface StatsCardProps {
  distance: string;
  time: string;
  calories: string;
}

export default function StatsCard({ distance, time, calories }: StatsCardProps) {
  const stats = [
    {
      icon: (
        <span className="text-2xl">📍</span>
      ),
      value: `${distance} Kilometer`,
      label: 'Distance'
    },
    {
      icon: (
        <span className="text-2xl">⏱️</span>
      ),
      value: `${time} minutes`,
      label: 'Time'
    },
    {
      icon: (
        <span className="text-2xl">🔥</span>
      ),
      value: `${calories} Calories`,
      label: 'Calories'
    }
  ];

  return (
    <div className="bg-white rounded-xl p-2">
      <h2 className="text-gray-800 font-semibold text-lg mb-2 flex items-center gap-2">
        <span className="text-xl">📅</span>
        JUL 17 Today
      </h2>
      
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-2 shadow-sm">
              {stat.icon}
            </div>
            <div className="text-gray-800 font-medium text-sm">
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
