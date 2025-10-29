import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      setAnalytics(response.data);
    } catch (error) {
      toast.error('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    toast.success('Report export started (mock)');
  };

  if (loading) return <div className="flex items-center justify-center h-64">Loading analytics...</div>;

  const COLORS = ['#0A6EBD', '#16A34A', '#D97706', '#DC2626', '#475569'];
  const statusData = analytics?.status_distribution ? Object.entries(analytics.status_distribution).map(([key, value]) => ({
    name: key.replace('_', ' '),
    value
  })) : [];

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-['Space_Grotesk'] font-bold tracking-tight">Analytics & Reporting</h1>
          <p className="text-sm text-slate-600 mt-1">Insights and performance metrics</p>
        </div>
        <Button onClick={handleExport} data-testid="report-export-button" className="gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-slate-200/70">
          <CardHeader>
            <CardTitle className="font-['Space_Grotesk']">Orders Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80" data-testid="chart-orders">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics?.trend_data || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#0A6EBD" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/70">
          <CardHeader>
            <CardTitle className="font-['Space_Grotesk']">Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80" data-testid="chart-on-time">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                    {statusData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
