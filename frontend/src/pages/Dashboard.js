import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';

function Dashboard() {
  const [stats, setStats] = useState({
    productCount: 0,
    customerCount: 0,
    orderCount: 0,
    lowStockProducts: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [products, customers, orders] = await Promise.all([
        apiClient.get('/products?limit=1000'),
        apiClient.get('/customers?limit=1000'),
        apiClient.get('/orders?limit=1000')
      ]);

      const lowStock = products.data.filter(p => p.quantity < 10);

      setStats({
        productCount: products.data.length,
        customerCount: customers.data.length,
        orderCount: orders.data.length,
        lowStockProducts: lowStock
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Products" count={stats.productCount} />
        <StatCard title="Total Customers" count={stats.customerCount} />
        <StatCard title="Total Orders" count={stats.orderCount} />
      </div>

      {stats.lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">⚠️ Low Stock Products</h2>
          <div className="space-y-2">
            {stats.lowStockProducts.map(product => (
              <div key={product.id} className="flex justify-between text-sm">
                <span>{product.name}</span>
                <span className="font-semibold">{product.quantity} in stock</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, count }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-gray-500 text-sm font-semibold">{title}</h3>
      <p className="text-4xl font-bold text-blue-600 mt-2">{count}</p>
    </div>
  );
}

export default Dashboard;
