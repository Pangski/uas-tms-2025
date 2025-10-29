import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [carriers, setCarriers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    customer_name: '',
    pickup_address: '',
    pickup_lat: 37.7749,
    pickup_lng: -122.4194,
    dropoff_address: '',
    dropoff_lat: 37.8044,
    dropoff_lng: -122.2712,
    notes: ''
  });

  useEffect(() => {
    fetchOrders();
    fetchCarriers();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchCarriers = async () => {
    try {
      const response = await api.get('/carriers');
      setCarriers(response.data);
    } catch (error) {
      console.error('Failed to fetch carriers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orders', formData);
      toast.success('Order created successfully!');
      setDialogOpen(false);
      fetchOrders();
      setFormData({
        customer_name: '',
        pickup_address: '',
        pickup_lat: 37.7749,
        pickup_lng: -122.4194,
        dropoff_address: '',
        dropoff_lat: 37.8044,
        dropoff_lng: -122.2712,
        notes: ''
      });
    } catch (error) {
      toast.error('Failed to create order');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}`, { status: newStatus });
      toast.success('Status updated!');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleAssignCarrier = async (orderId, carrierId) => {
    try {
      const carrier = carriers.find(c => c.id === carrierId);
      await api.put(`/orders/${orderId}`, { 
        carrier_id: carrierId,
        carrier_name: carrier?.name
      });
      toast.success('Carrier assigned!');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to assign carrier');
    }
  };

  const handleDelete = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await api.delete(`/orders/${orderId}`);
        toast.success('Order deleted!');
        fetchOrders();
      } catch (error) {
        toast.error('Failed to delete order');
      }
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      planned: 'bg-slate-100 text-slate-700',
      in_transit: 'bg-sky-100 text-sky-800',
      delivered: 'bg-emerald-100 text-emerald-800',
      delayed: 'bg-amber-100 text-amber-800',
      exception: 'bg-rose-100 text-rose-800'
    };
    return <Badge className={variants[status] || 'bg-gray-100'} data-testid="order-status-badge">{status.replace('_', ' ')}</Badge>;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading orders...</div>;
  }

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-['Space_Grotesk'] font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Order Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Create and manage transport orders</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="create-order-button" className="gap-2">
              <Plus className="w-4 h-4" />
              Create Order
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Order</DialogTitle>
              <DialogDescription>Fill in the order details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Customer Name</Label>
                <Input
                  data-testid="order-customer-input"
                  value={formData.customer_name}
                  onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Pickup Address</Label>
                  <Input
                    data-testid="order-pickup-input"
                    value={formData.pickup_address}
                    onChange={(e) => setFormData({ ...formData, pickup_address: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Dropoff Address</Label>
                  <Input
                    data-testid="order-dropoff-input"
                    value={formData.dropoff_address}
                    onChange={(e) => setFormData({ ...formData, dropoff_address: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Notes (Optional)</Label>
                <Input
                  data-testid="order-notes-input"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" data-testid="order-submit-button">Create Order</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-slate-200/70 dark:border-slate-700/60">
        <CardHeader>
          <CardTitle className="font-['Space_Grotesk']">Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="responsive-table">
            <Table data-testid="order-table">
              <TableHeader>
                <TableRow>
                  <TableHead>Order #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Pickup</TableHead>
                  <TableHead>Dropoff</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Carrier</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-slate-500 py-8">
                      No orders yet. Create your first order!
                    </TableCell>
                  </TableRow>
                ) : (
                  orders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                      <TableCell className="font-['Roboto_Mono'] text-sm">{order.order_number}</TableCell>
                      <TableCell>{order.customer_name}</TableCell>
                      <TableCell className="text-sm max-w-[150px] truncate">{order.pickup_address}</TableCell>
                      <TableCell className="text-sm max-w-[150px] truncate">{order.dropoff_address}</TableCell>
                      <TableCell>
                        <Select value={order.status} onValueChange={(val) => handleStatusChange(order.id, val)}>
                          <SelectTrigger className="w-32" data-testid={`status-select-${order.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="planned">Planned</SelectItem>
                            <SelectItem value="in_transit">In Transit</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="delayed">Delayed</SelectItem>
                            <SelectItem value="exception">Exception</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Select value={order.carrier_id || ''} onValueChange={(val) => handleAssignCarrier(order.id, val)}>
                          <SelectTrigger className="w-40" data-testid={`carrier-select-${order.id}`}>
                            <SelectValue placeholder="Assign carrier" />
                          </SelectTrigger>
                          <SelectContent>
                            {carriers.map((carrier) => (
                              <SelectItem key={carrier.id} value={carrier.id}>
                                {carrier.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(order.id)}
                          data-testid={`delete-order-${order.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Orders;
