import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { toast } from 'sonner';
import { Navigation } from 'lucide-react';

// Fix leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const RoutePlanning = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [route, setRoute] = useState([]);
  const [center, setCenter] = useState([37.7749, -122.4194]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      const unassignedOrders = response.data.filter(o => o.status === 'planned');
      setOrders(unassignedOrders);
    } catch (error) {
      toast.error('Failed to fetch orders');
    }
  };

  const handleOptimize = async () => {
    if (selectedOrders.length === 0) {
      toast.error('Select at least one order');
      return;
    }

    const stops = selectedOrders.map(orderId => {
      const order = orders.find(o => o.id === orderId);
      return {
        pickup: { lat: order.pickup_lat, lng: order.pickup_lng },
        dropoff: { lat: order.dropoff_lat, lng: order.dropoff_lng }
      };
    });

    try {
      const response = await api.post('/routes/optimize', { stops });
      // Create route line from all selected orders
      const routeLine = [];
      selectedOrders.forEach(orderId => {
        const order = orders.find(o => o.id === orderId);
        routeLine.push([order.pickup_lat, order.pickup_lng]);
        routeLine.push([order.dropoff_lat, order.dropoff_lng]);
      });
      setRoute(routeLine);
      toast.success(`Route optimized! Distance: ${response.data.total_distance_km}km, Time: ${response.data.total_time_minutes}min`);
    } catch (error) {
      toast.error('Failed to optimize route');
    }
  };

  const toggleOrderSelection = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) ? prev.filter(id => id !== orderId) : [...prev, orderId]
    );
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-3xl font-['Space_Grotesk'] font-bold tracking-tight">Route Planning & Optimization</h1>
        <p className="text-sm text-slate-600 mt-1">Plan and optimize delivery routes</p>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(320px,420px)_1fr] gap-6">
        {/* Left Panel */}
        <Card className="border-slate-200/70">
          <CardHeader>
            <CardTitle className="font-['Space_Grotesk']">Unassigned Orders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2" data-testid="stops-list">
              {orders.length === 0 ? (
                <p className="text-sm text-slate-500">No unassigned orders</p>
              ) : (
                orders.map(order => (
                  <div
                    key={order.id}
                    onClick={() => toggleOrderSelection(order.id)}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedOrders.includes(order.id)
                        ? 'border-[hsl(var(--brand))] bg-blue-50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{order.order_number}</div>
                    <div className="text-xs text-slate-500 mt-1">{order.customer_name}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {order.pickup_address.substring(0, 30)}... → {order.dropoff_address.substring(0, 30)}...
                    </div>
                  </div>
                ))
              )}
            </div>
            <Button 
              onClick={handleOptimize} 
              data-testid="optimize-route-button" 
              className="w-full gap-2"
              disabled={selectedOrders.length === 0}
            >
              <Navigation className="w-4 h-4" />
              Optimize Route ({selectedOrders.length} orders)
            </Button>
          </CardContent>
        </Card>

        {/* Map Panel */}
        <div className="relative h-[60vh] lg:h-[calc(100vh-200px)] rounded-xl overflow-hidden border border-slate-200/70" data-testid="map-panel">
          <MapContainer
            center={center}
            zoom={12}
            className="h-full w-full"
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {selectedOrders.map(orderId => {
              const order = orders.find(o => o.id === orderId);
              if (!order) return null;
              return (
                <React.Fragment key={order.id}>
                  <Marker position={[order.pickup_lat, order.pickup_lng]} />
                  <Marker position={[order.dropoff_lat, order.dropoff_lng]} />
                </React.Fragment>
              );
            })}
            {route.length > 0 && (
              <Polyline 
                positions={route} 
                pathOptions={{ color: '#0A6EBD', weight: 4 }} 
                data-testid="route-polyline"
              />
            )}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default RoutePlanning;
