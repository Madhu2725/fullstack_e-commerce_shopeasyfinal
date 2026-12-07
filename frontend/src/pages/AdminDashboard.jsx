import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const EMPTY_FORM = { name: '', description: '', price: '', category: '', image: '', stock: '' };
const CATEGORIES = ['Electronics', 'Footwear', 'Accessories', 'Sports'];
const STATUSES = ['pending', 'processing', 'shipped', 'delivered'];

export default function AdminDashboard() {
  const { toast } = useToast();
  const [tab, setTab] = useState('stats');
  const [stats, setStats] = useState({});
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (tab === 'stats') api.get('/admin/stats').then(({ data }) => setStats(data)).catch(() => {});
    if (tab === 'products') api.get('/products?limit=100').then(({ data }) => setProducts(data.products)).catch(() => {});
    if (tab === 'orders') api.get('/admin/orders').then(({ data }) => setOrders(data.orders)).catch(() => {});
  }, [tab]);

  const handleProductSave = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
      if (editId) {
        await api.put(`/admin/products/${editId}`, payload);
        toast('Product updated!');
      } else {
        await api.post('/admin/products', payload);
        toast('Product created!');
      }
      setForm(EMPTY_FORM); setEditId(null);
      const { data } = await api.get('/products?limit=100');
      setProducts(data.products);
    } catch (err) { toast(err.response?.data?.message || 'Failed', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await api.delete(`/admin/products/${id}`);
    toast('Product deleted', 'info');
    setProducts(prev => prev.filter(p => p._id !== id));
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o));
      toast('Order status updated!');
    } catch { toast('Failed to update status', 'error'); }
  };

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <div className="admin-tabs">
        {['stats', 'products', 'orders'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={tab === t ? 'btn-primary' : 'btn-outline'}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'stats' && (
        <div className="profile-stats" style={{ marginTop: '1.5rem' }}>
          <div className="stat-card"><span className="stat-num">{stats.totalProducts}</span><span className="stat-label">Products</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalOrders}</span><span className="stat-label">Orders</span></div>
          <div className="stat-card"><span className="stat-num">{stats.totalUsers}</span><span className="stat-label">Users</span></div>
          <div className="stat-card"><span className="stat-num">${(stats.totalRevenue || 0).toFixed(2)}</span><span className="stat-label">Revenue</span></div>
        </div>
      )}

      {tab === 'products' && (
        <div className="admin-products">
          <form onSubmit={handleProductSave} className="admin-form">
            <h3>{editId ? 'Edit Product' : 'Add New Product'}</h3>
            <div className="admin-form-grid">
              <input placeholder="Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <input placeholder="Price *" type="number" step="0.01" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
              <input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                <option value="">Select Category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="span-2" />
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="span-2" rows={2} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn-primary">{editId ? 'Update' : 'Create'}</button>
              {editId && <button type="button" className="btn-outline" onClick={() => { setForm(EMPTY_FORM); setEditId(null); }}>Cancel</button>}
            </div>
          </form>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td><img src={p.image} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} /></td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>{p.stock}</td>
                    <td>
                      <button className="btn-outline" style={{ marginRight: 6 }} onClick={() => { setForm({ name: p.name, description: p.description || '', price: p.price, category: p.category || '', image: p.image || '', stock: p.stock }); setEditId(p._id); setTab('products'); }}>Edit</button>
                      <button className="btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="admin-table-wrap" style={{ marginTop: '1.5rem' }}>
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>User</th><th>Total</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td>#{o._id.slice(-8).toUpperCase()}</td>
                  <td>{o.user?.name}<br /><small>{o.user?.email}</small></td>
                  <td>${o.total.toFixed(2)}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select value={o.status} onChange={e => handleStatusChange(o._id, e.target.value)} className="status-select">
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
