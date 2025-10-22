'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';

// Fix para los iconos de Leaflet en Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
  className?: string;
}

export default function MapComponent({ className = '' }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      // Coordenadas de ejemplo (Chennai, India - basado en los nombres de calles de la imagen)
      const center: [number, number] = [13.0827, 80.2707];
      
      // Crear el mapa
      const map = L.map(mapRef.current).setView(center, 15);
      mapInstanceRef.current = map;

      // Agregar capa de OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      // Crear puntos de la ruta (simulando la ruta de la imagen)
      const routePoints: [number, number][] = [
        [13.0827, 80.2707], // Punto de inicio (Kendriya)
        [13.0830, 80.2710],
        [13.0835, 80.2715],
        [13.0840, 80.2720],
        [13.0845, 80.2725],
        [13.0850, 80.2730], // Punto final (Nirmala Girls HSS)
      ];

      // Crear la línea de ruta amarilla
      const routeLine = L.polyline(routePoints, {
        color: '#fbbf24', // Amarillo
        weight: 6,
        opacity: 0.8,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);

      // Agregar marcador de inicio
      const startMarker = L.circleMarker(routePoints[0], {
        radius: 8,
        fillColor: '#000000',
        color: '#000000',
        weight: 2,
        opacity: 1,
        fillOpacity: 1
      }).addTo(map);

      startMarker.bindPopup('Kendriya').openPopup();

      // Agregar marcador de destino
      const endMarker = L.circleMarker(routePoints[routePoints.length - 1], {
        radius: 12,
        fillColor: '#3b82f6',
        color: '#1e40af',
        weight: 3,
        opacity: 1,
        fillOpacity: 1
      }).addTo(map);

      endMarker.bindPopup('Nirmala Girls HSS').openPopup();

      // Agregar flecha al final de la ruta
      const lastPoint = routePoints[routePoints.length - 1];
      const secondLastPoint = routePoints[routePoints.length - 2];
      
      // Calcular ángulo para la flecha
      const angle = Math.atan2(
        lastPoint[0] - secondLastPoint[0],
        lastPoint[1] - secondLastPoint[1]
      );

      const arrowSize = 0.0005;
      const arrowPoint1: [number, number] = [
        lastPoint[0] - arrowSize * Math.cos(angle - Math.PI / 6),
        lastPoint[1] - arrowSize * Math.sin(angle - Math.PI / 6)
      ];
      const arrowPoint2: [number, number] = [
        lastPoint[0] - arrowSize * Math.cos(angle + Math.PI / 6),
        lastPoint[1] - arrowSize * Math.sin(angle + Math.PI / 6)
      ];

      L.polygon([lastPoint, arrowPoint1, arrowPoint2], {
        color: '#fbbf24',
        fillColor: '#fbbf24',
        fillOpacity: 1,
        weight: 2
      }).addTo(map);

      // Ajustar la vista para mostrar toda la ruta
      map.fitBounds(routeLine.getBounds(), { padding: [20, 20] });
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return <div ref={mapRef} className={`w-full h-full ${className}`} />;
}
