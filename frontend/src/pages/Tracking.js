import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Tracking = () => {
  const [orders, setOrders] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [center, setCenter] = useState([37.7749, -122.4194]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, vehiclesRes] = await Promise.all([
        api.get('/orders'),
        api.get('/vehicles')
      ]);
      const activeOrders = ordersRes.data.filter(o => o.status === 'in_transit');
      setOrders(activeOrders);
      setVehicles(vehiclesRes.data);
    } catch (error) {
      console.error('Failed to fetch tracking data');
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      in_transit: 'bg-sky-100 text-sky-800',
      delayed: 'bg-amber-100 text-amber-800',
    };
    return <Badge className={variants[status]}>{status.replace('_', ' ')}</Badge>;
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-3xl font-['Space_Grotesk'] font-bold tracking-tight">Live Tracking & Visibility</h1>
        <p className="text-sm text-slate-600 mt-1">Real-time tracking of active shipments</p>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(320px,420px)_1fr] gap-6">
        {/* Active Orders List */}
        <Card className="border-slate-200/70">
          <CardHeader>
            <CardTitle className="font-['Space_Grotesk']">Active Shipments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {orders.length === 0 ? (
              <p className="text-sm text-slate-500">No active shipments</p>
            ) : (
              orders.map(order => (
                <div key={order.id} className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-['Roboto_Mono'] text-sm font-semibold">{order.order_number}</span>
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="text-xs text-slate-600">{order.customer_name}</div>
                  <div className="text-xs text-slate-500 mt-1">{order.carrier_name || 'No carrier'}</div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Map */}
        <div className="relative h-[60vh] lg:h-[calc(100vh-200px)] rounded-xl overflow-hidden border border-slate-200/70" data-testid="tracking-map">
          <MapContainer center={center} zoom={12} className="h-full w-full" scrollWheelZoom={true}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {vehicles.map(vehicle => {
              if (!vehicle.current_lat || !vehicle.current_lng) return null;
              return (
                <Marker
                  key={vehicle.id}
                  position={[vehicle.current_lat, vehicle.current_lng]}
                  data-testid="map-vehicle-marker"
                >
                  <Popup>
                    <div className="font-['Karla']">
                      <div className="font-semibold">{vehicle.vehicle_number}</div>
                      <div className="text-sm">{vehicle.driver_name}</div>
                      <div className="text-xs text-slate-500">{vehicle.vehicle_type}</div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
