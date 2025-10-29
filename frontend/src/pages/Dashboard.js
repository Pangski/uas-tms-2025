import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, TrendingUp, Truck, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, ordersRes] = await Promise.all([
        api.get('/analytics/dashboard'),
        api.get('/orders')
      ]);
      setAnalytics(analyticsRes.data);
      setRecentOrders(ordersRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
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
    return (
      <Badge className={variants[status] || 'bg-gray-100'} data-testid="order-status-badge">
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg font-['Karla']">Loading dashboard...</div>
      </div>
    );
  }

  const COLORS = ['#0A6EBD', '#16A34A', '#D97706', '#DC2626', '#475569'];
  const pieData = analytics?.status_distribution ? [
    { name: 'Planned', value: analytics.status_distribution.planned },
    { name: 'In Transit', value: analytics.status_distribution.in_transit },
    { name: 'Delivered', value: analytics.status_distribution.delivered },
    { name: 'Delayed', value: analytics.status_distribution.delayed },
    { name: 'Exception', value: analytics.status_distribution.exception },
  ].filter(item => item.value > 0) : [];

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-3xl font-['Space_Grotesk'] font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Dashboard
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Overview of your transport operations</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200/70 dark:border-slate-700/60">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-['Karla']">Total Orders</p>
                <p className="text-2xl font-['Space_Grotesk'] font-semibold mt-2" data-testid="kpi-total-orders">
                  {analytics?.kpis.total_orders || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-[hsl(var(--brand))]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/70 dark:border-slate-700/60">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-['Karla']">On-time %</p>
                <p className="text-2xl font-['Space_Grotesk'] font-semibold mt-2" data-testid="kpi-on-time">
                  {analytics?.kpis.on_time_percentage || 0}%
                </p>
                <p className="text-xs text-emerald-600 mt-1">+2.5% from last week</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/70 dark:border-slate-700/60">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-['Karla']">Active Vehicles</p>
                <p className="text-2xl font-['Space_Grotesk'] font-semibold mt-2" data-testid="kpi-active-vehicles">
                  {analytics?.kpis.active_vehicles || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-[hsl(var(--accent))]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/70 dark:border-slate-700/60">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-['Karla']">Exceptions</p>
                <p className="text-2xl font-['Space_Grotesk'] font-semibold mt-2" data-testid="kpi-exceptions">
                  {analytics?.kpis.exceptions || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-8 border-slate-200/70 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="font-['Space_Grotesk']">Orders Trend (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64" data-testid="chart-orders-trend">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics?.trend_data || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="orders" stroke="#0A6EBD" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 border-slate-200/70 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="font-['Space_Grotesk']">Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64" data-testid="chart-status-distribution">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card className="border-slate-200/70 dark:border-slate-700/60">
        <CardHeader>
          <CardTitle className="font-['Space_Grotesk']">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="responsive-table">
            <Table data-testid="recent-orders-table">
              <TableHeader>
                <TableRow>
                  <TableHead className="font-['Space_Grotesk']">Order #</TableHead>
                  <TableHead className="font-['Space_Grotesk']">Customer</TableHead>
                  <TableHead className="font-['Space_Grotesk']">Pickup → Dropoff</TableHead>
                  <TableHead className="font-['Space_Grotesk']">Status</TableHead>
                  <TableHead className="font-['Space_Grotesk']">Carrier</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-slate-500 py-8">
                      No orders yet. Create your first order!
                    </TableCell>
                  </TableRow>
                ) : (
                  recentOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                      <TableCell className="font-['Roboto_Mono'] text-sm">{order.order_number}</TableCell>
                      <TableCell className="font-['Karla']">{order.customer_name}</TableCell>
                      <TableCell className="font-['Karla'] text-sm">
                        {order.pickup_address.substring(0, 20)}... → {order.dropoff_address.substring(0, 20)}...
                      </TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell className="font-['Karla']">{order.carrier_name || 'Unassigned'}</TableCell>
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

export default Dashboard;
