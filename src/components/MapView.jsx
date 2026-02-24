import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon issue in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView = ({ events }) => {
  const centerPosition = [20.5937, 78.9629];

  return (
    <div className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-600/5 blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tight">Interactive Map</h2>
          <p className="text-slate-400 font-medium">Global discovery of inter-college innovation hubs.</p>
        </div>

        <div className="rounded-[40px] overflow-hidden glass-card p-4 border border-white/10 shadow-2xl relative group">
          <div className="absolute top-8 right-8 z-10 glass px-4 py-2 rounded-xl border border-white/10">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Live Events
            </span>
          </div>

          <MapContainer
            center={centerPosition}
            zoom={5}
            style={{ height: '600px', width: '100%', borderRadius: '28px' }}
            className="z-0 grayscale contrast-[1.2] invert-[0.9] hue-rotate-[200deg]"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            {events.map((event) => (
              <Marker key={event.id} position={event.coordinates}>
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <h3 className="font-black text-slate-900 text-base uppercase tracking-tight">{event.title}</h3>
                    <div className="flex flex-col gap-0.5 mt-1">
                      <p className="text-indigo-600 font-bold text-xs">{event.college}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Club: {event.conducting_club}</p>
                    </div>
                    <div className="h-[1px] w-full bg-slate-100 my-2"></div>
                    <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {event.location}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default MapView;
