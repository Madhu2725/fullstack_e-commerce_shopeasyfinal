import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [stats, setStats] = useState({ totalOrders: 0, totalSpent: 0 });
  const [form, setForm] = useState({ name: user?.name || '', currentPassword: '', newPassword: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/profile/stats').then(({ data }) => setStats(data)).catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { name: form.name };
      if (form.newPassword) {
        payload.currentPassword = form.currentPassword;
        payload.newPassword = form.newPassword;
      }
      await api.put('/profile/me', payload);
      toast('Profile updated!');
      setForm(f => ({ ...f, currentPassword: '', newPassword: '' }));
    } catch (err) {
      toast(err.response?.data?.message || 'Update failed', 'error');
    } finally { setSaving(false); }
  };

  return (
    <div className="page">
      <h2>My Profile</h2>
      <div className="profile-layout">
        <div className="profile-stats">
          <div className="stat-card">
            <span className="stat-num">{stats.totalOrders}</span>
            <span className="stat-label">Total Orders</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">${stats.totalSpent.toFixed(2)}</span>
            <span className="stat-label">Total Spent</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">{user?.email}</span>
            <span className="stat-label">Email</span>
          </div>
        </div>

        <form onSubmit={handleSave} className="profile-form">
          <h3>Edit Profile</h3>
          <label>Full Name</label>
          <input
            type="text" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
          <h3>Change Password <span style={{fontSize:'0.8rem',color:'#94a3b8'}}>(optional)</span></h3>
          <input
            type="password" placeholder="Current Password"
            value={form.currentPassword}
            onChange={e => setForm({ ...form, currentPassword: e.target.value })}
          />
          <input
            type="password" placeholder="New Password (min 6 chars)"
            value={form.newPassword} minLength={6}
            onChange={e => setForm({ ...form, newPassword: e.target.value })}
          />
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
