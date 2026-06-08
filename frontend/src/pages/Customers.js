import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await apiClient.get('/customers');
      setCustomers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching customers:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiClient.post('/customers', formData);
      setFormData({ name: '', email: '', phone: '', address: '' });
      setShowForm(false);
      fetchCustomers();
    } catch (error) {
      setError(error.response?.data?.detail || 'Error adding customer');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await apiClient.delete(`/customers/${id}`);
        fetchCustomers();
      } catch (error) {
        setError('Error deleting customer');
      }
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Customers</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : '+ Add Customer'}
        </button>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <input
              type="tel"
              placeholder="Phone"
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="border rounded px-4 py-2"
            />
          </div>
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded mt-4 hover:bg-green-700">
            Add Customer
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {customers.map(customer => (
          <div key={customer.id} className="bg-white rounded-lg shadow p-4">
            <h3 className="font-bold text-lg">{customer.name}</h3>
            <p className="text-sm text-gray-500">{customer.email}</p>
            <p className="text-sm">{customer.phone}</p>
            {customer.address && <p className="text-sm text-gray-500">{customer.address}</p>}
            <button
              onClick={() => handleDelete(customer.id)}
              className="bg-red-600 text-white px-4 py-1 rounded mt-3 w-full hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Customers;
