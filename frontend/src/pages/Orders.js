import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer_id: '',
    items: [{ product_id: '', quantity: '' }]
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes, customersRes] = await Promise.all([
        apiClient.get('/orders'),
        apiClient.get('/products'),
        apiClient.get('/customers')
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
      setCustomers(customersRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        customer_id: parseInt(formData.customer_id),
        items: formData.items.map(item => ({
          product_id: parseInt(item.product_id),
          quantity: parseInt(item.quantity)
        }))
      };
      await apiClient.post('/orders', payload);
      setFormData({ customer_id: '', items: [{ product_id: '', quantity: '' }] });
      setShowForm(false);
      fetchData();
    } catch (error) {
      setError(error.response?.data?.detail || 'Error creating order');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await apiClient.delete(`/orders/${id}`);
        fetchData();
      } catch (error) {
        setError('Error canceling order');
      }
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : '+ Create Order'}
        </button>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Customer</label>
            <select
              required
              value={formData.customer_id}
              onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
              className="border rounded px-4 py-2 w-full"
            >
              <option value="">Select a customer</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-semibold">Items</label>
            {formData.items.map((item, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-4 mb-2">
                <select
                  required
                  value={item.product_id}
                  onChange={(e) => {
                    const newItems = [...formData.items];
                    newItems[idx].product_id = e.target.value;
                    setFormData({...formData, items: newItems});
                  }}
                  className="border rounded px-4 py-2"
                >
                  <option value="">Select product</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.quantity} left)</option>)}
                </select>
                <input
                  type="number"
                  placeholder="Quantity"
                  required
                  min="1"
                  value={item.quantity}
                  onChange={(e) => {
                    const newItems = [...formData.items];
                    newItems[idx].quantity = e.target.value;
                    setFormData({...formData, items: newItems});
                  }}
                  className="border rounded px-4 py-2"
                />
              </div>
            ))}
          </div>

          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Create Order
          </button>
        </form>
      )}

      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-lg">Order #{order.id}</h3>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm">{order.status}</span>
            </div>
            <p className="text-sm mb-2">Items: {order.items.length}</p>
            <p className="text-lg font-semibold text-green-600 mb-3">Total: ${order.total_amount.toFixed(2)}</p>
            <button
              onClick={() => handleDelete(order.id)}
              className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
            >
              Cancel Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
