import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: '',
    quantity: '',
    description: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await apiClient.get('/products');
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiClient.post('/products', {
        ...formData,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity)
      });
      setFormData({ name: '', sku: '', price: '', quantity: '', description: '' });
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      setError(error.response?.data?.detail || 'Error adding product');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await apiClient.delete(`/products/${id}`);
        fetchProducts();
      } catch (error) {
        setError('Error deleting product');
      }
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : '+ Add Product'}
        </button>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <input
              type="text"
              placeholder="SKU"
              required
              value={formData.sku}
              onChange={(e) => setFormData({...formData, sku: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <input
              type="number"
              placeholder="Price"
              required
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <input
              type="number"
              placeholder="Quantity"
              required
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              className="border rounded px-4 py-2"
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="border rounded px-4 py-2 md:col-span-2"
              rows="2"
            />
          </div>
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded mt-4 hover:bg-green-700">
            Add Product
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4">
            <h3 className="font-bold text-lg">{product.name}</h3>
            <p className="text-sm text-gray-500">SKU: {product.sku}</p>
            <p className="text-lg font-semibold text-blue-600 mt-2">${product.price}</p>
            <p className="text-sm">Stock: {product.quantity}</p>
            <button
              onClick={() => handleDelete(product.id)}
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

export default Products;
