import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import {
  authApi,
  profileApi,
  ordersApi,
  favoritesApi,
  reviewsApi,
  notificationsApi,
  getToken,
  clearToken,
} from '../services/api';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [ordersData, setOrdersData] = useState([]);
  const [favoriteCakes, setFavoriteCakes] = useState([]);
  const [reviewsData, setReviewsData] = useState([]);
  const [notificationsData, setNotificationsData] = useState([]);
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');
  const [dashboardLoading, setDashboardLoading] = useState(true);

  const totalOrders = ordersData.length;
  const pendingOrders = ordersData.filter((order) => order.status?.toLowerCase() === 'pending').length;
  const favoriteCount = favoriteCakes.length;
  const rewardPoints = totalOrders * 15 + favoriteCount * 8;

  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate('/account');
      return;
    }

    const loadUserDashboard = async () => {
      setDashboardLoading(true);
      try {
        const meData = await authApi.me();
        const user = meData.user;
        if (!user || user.role !== 'customer') {
          navigate('/account');
          return;
        }

        setProfile({
          displayName: user.name,
          email: user.email,
          photoURL:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
          role: user.role,
        });
        setProfileName(user.name || '');
        setProfileEmail(user.email || '');

        const [orders, favorites, reviews, notifications] = await Promise.all([
          ordersApi.list(),
          favoritesApi.list(),
          reviewsApi.list(),
          notificationsApi.list(),
        ]);

        setOrdersData(Array.isArray(orders) ? orders : []);
        setFavoriteCakes(Array.isArray(favorites) ? favorites : []);
        setReviewsData(Array.isArray(reviews) ? reviews : []);
        setNotificationsData(Array.isArray(notifications) ? notifications : []);
      } catch (error) {
        console.error('User dashboard load failed:', error);
        if (error.status === 401) {
          clearToken();
          navigate('/account');
        }
      } finally {
        setDashboardLoading(false);
      }
    };

    loadUserDashboard();
  }, [navigate]);

  const handleCancelOrder = async (order) => {
    if (!window.confirm(`Cancel order #${order.id}?`)) return;
    try {
      const res = await ordersApi.cancel(order.id);
      if (res?.order) {
        setOrdersData((prev) => prev.map((o) => (o.id === order.id ? res.order : o)));
      }
    } catch (error) {
      window.alert(error.message || 'Could not cancel order.');
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileMessage('');
    setProfileSaving(true);
    try {
      const res = await profileApi.update({
        name: profileName.trim(),
        email: profileEmail.trim(),
      });
      if (res?.user) {
        setProfile((prev) => ({
          ...prev,
          displayName: res.user.name,
          email: res.user.email,
        }));
        setProfileMessage('Profile updated successfully!');
      }
    } catch (error) {
      setProfileMessage(error.message || 'Could not update profile.');
    } finally {
      setProfileSaving(false);
    }
  };

  const handleLogout = async () => {
    if (getToken()) {
      try {
        await authApi.logout();
      } catch (error) {
        console.error('Laravel logout failed:', error);
      }
      clearToken();
    }
    localStorage.removeItem('sweetcake_user');
    localStorage.removeItem('sweetcake_user_profile');
    navigate('/account');
  };

  return (
    <div className="dashboard-wrapper">
      <aside className="dash-sidebar">
        <div className="sidebar-logo">
          
          <span>SweetCake</span>
        </div>
        <ul className="sidebar-menu">
          <li>
            <button className={`sidebar-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
              Dashboard
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
              My Orders
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
              Favorite Cakes
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>
              My Reviews
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
              My Profile
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
              Settings
            </button>
          </li>
          <li className="sidebar-footer">
            <button className="sidebar-link" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => {}}>
              
            </button>
            <div className="topbar-search">
              
              <input type="text" placeholder="Search cakes..." />
            </div>
          </div>
          <div className="topbar-right">
            <div className="notification-bell">
              <Bell />
              <span className="notification-badge">{notificationsData.length}</span>
            </div>
            <button className="user-profile-btn">
              <div className="profile-info">
                <span className="profile-name">{profile?.displayName || 'Customer'}</span>
                <span className="profile-role">Customer</span>
              </div>
            </button>
          </div>
        </header>

        <main className="dash-content">
          {activeTab === 'dashboard' && (
            <>
              <div className="dash-header-welcome">
                <h1>Welcome back, {profile?.displayName || 'Guest'}!</h1>
                <p>Treat yourself to something sweet today!</p>
              </div>
              <div className="stats-grid">
                <div className="stat-card pink-theme">
                  <div className="stat-icon-box">
                    
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{totalOrders}</span>
                    <span className="stat-label">Total Orders</span>
                  </div>
                </div>
                <div className="stat-card orange-theme">
                  <div className="stat-icon-box">
                    <ClockIcon />
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{pendingOrders}</span>
                    <span className="stat-label">Pending Orders</span>
                  </div>
                </div>
                <div className="stat-card purple-theme">
                  <div className="stat-icon-box">
                    
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{favoriteCount}</span>
                    <span className="stat-label">Favorite Cakes</span>
                  </div>
                </div>
                <div className="stat-card green-theme">
                  <div className="stat-icon-box">
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>★</span>
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{rewardPoints}</span>
                    <span className="stat-label">Reward Points</span>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid-user" style={{ gridTemplateColumns: '1.4fr 0.8fr', gap: '24px' }}>
                <div className="dash-card">
                  <div className="card-header-flex">
                    <h3 className="card-title">Recent Orders</h3>
                    <button className="card-action-btn">View All</button>
                  </div>
                  <div className="orders-list-flex">
                    {dashboardLoading ? (
                      <div className="empty-state">Loading recent orders...</div>
                    ) : ordersData.length === 0 ? (
                      <div className="empty-state">You have no orders yet. Start shopping for your first cake!</div>
                    ) : (
                      ordersData.map((order) => {
                        const firstItem = order.items?.[0] || {};
                        const displayPrice = order.subtotal != null ? `$${Number(order.subtotal).toFixed(2)}` : order.price || order.total || '$0';
                        const displayName = order.orderName || firstItem.cake_name || firstItem.name || 'Cake Order';
                        const displayImage = order.orderImage || firstItem.image || firstItem.img || `${import.meta.env.BASE_URL}images/3.jpg`;
                        const displayDate = order.orderDate || order.date || (order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A');

                        return (
                          <div className="order-list-item" key={order.id}>
                            <div className="order-item-left">
                              <img src={displayImage} alt={displayName} className="order-item-img" />
                              <div className="order-item-details">
                                <span className="order-item-name">{displayName}</span>
                                <span className="order-item-id-date">Order ID: {order.id} • {displayDate}</span>
                              </div>
                            </div>
                            <div className="order-item-right">
                              <span className="order-item-price">{displayPrice}</span>
                              <span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status || 'Pending'}</span>
                              <button className="btn-track">Track</button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="dash-card">
                  <div className="card-header-flex">
                    <h3 className="card-title">Favorite Cakes</h3>
                    <button className="card-action-btn">View All</button>
                  </div>
                  <div className="fav-cakes-grid">
                    {dashboardLoading ? (
                      <div className="empty-state">Loading favorite cakes...</div>
                    ) : favoriteCakes.length === 0 ? (
                      <div className="empty-state">No favorites yet. Save cakes you love for easy access.</div>
                    ) : (
                      favoriteCakes.map((cake) => (
                        <div className="fav-cake-card" key={cake.name}>
                          <img src={cake.image} alt={cake.name} className="fav-cake-img" />
                          <span className="fav-cake-name">{cake.name}</span>
                          <div className="fav-cake-footer">
                            <span className="fav-cake-price">{cake.price}</span>
                            <button className="fav-heart-btn"></button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="dash-header-welcome">
                <h1>My Orders</h1>
                <p>Review your recent orders and delivery status.</p>
              </div>
              <div className="dash-card">
                <div className="table-responsive">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Cake</th>
                        <th>Date</th>
                        <th>Price</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardLoading ? (
                        <tr>
                          <td colSpan="5" className="table-empty-state">Loading orders...</td>
                        </tr>
                      ) : ordersData.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="table-empty-state">No orders found yet. Place your first order to see it here.</td>
                        </tr>
                      ) : (
                        ordersData.map((order) => {
                          const firstItem = order.items?.[0] || {};
                          const cakeName = firstItem.cake_name || order.name || 'Cake Order';
                          const orderDate = order.date || order.orderDate || (order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A');
                          const orderPrice = order.subtotal != null ? `$${Number(order.subtotal).toFixed(2)}` : order.price || order.total || '$0.00';

                          return (
                            <tr key={order.id}>
                              <td>{order.id}</td>
                              <td>{cakeName}</td>
                              <td>{orderDate}</td>
                              <td>{orderPrice}</td>
                              <td><span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status || 'Pending'}</span></td>
                              <td>
                                {order.status === 'Pending' && (
                                  <button type="button" className="card-action-btn" onClick={() => handleCancelOrder(order)}>
                                    Cancel
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'favorites' && (
            <div>
              <div className="dash-header-welcome">
                <h1>Favorite Cakes</h1>
                <p>All your saved sweet selections.</p>
              </div>
              <div className="fav-cakes-grid">
                {favoriteCakes.map((cake) => (
                  <div className="fav-cake-card" key={cake.name}>
                    <img src={cake.image} alt={cake.name} className="fav-cake-img" />
                    <span className="fav-cake-name">{cake.name}</span>
                    <div className="fav-cake-footer">
                      <span className="fav-cake-price">{cake.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <>
              <div className="dash-header-welcome">
                <h1>My Reviews</h1>
                <p>Read and manage your recent cake reviews.</p>
              </div>
              <div className="dash-card" style={{ display: 'grid', gap: '16px' }}>
                {dashboardLoading ? (
                  <div className="empty-state">Loading reviews...</div>
                ) : reviewsData.length === 0 ? (
                  <div className="empty-state">No reviews yet. Share your thoughts after enjoying a cake!</div>
                ) : (
                  reviewsData.map((review) => (
                    <div key={review.id} style={{ padding: '18px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid var(--dash-border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '1rem' }}>{review.cake}</h3>
                          <p style={{ margin: 0, color: 'var(--dash-text-sub)' }}>{review.date}</p>
                        </div>
                        <span className="status-badge delivered" style={{ padding: '8px 14px' }}>{review.status}</span>
                      </div>
                      <p style={{ margin: 0, color: 'var(--dash-text-main)' }}>{review.summary}</p>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === 'profile' && (
            <div className="dash-card">
              <div className="dash-header-welcome">
                <h1>My Profile</h1>
                <p>Manage your account details and preferences.</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div className="profile-card" style={{ padding: '1.75rem', borderRadius: '20px', backgroundColor: '#FFF9FB', border: '1px solid rgba(216, 27, 96, 0.1)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <h2 style={{ marginBottom: '6px' }}>{profile?.displayName || 'Customer'}</h2>
                  <p style={{ color: '#7A6962', marginBottom: '12px' }}>{profile?.email || 'No email available'}</p>
                  <span className="status-badge delivered">Customer Account</span>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(216, 27, 96, 0.08)' }}>
                    <div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{totalOrders}</div>
                      <div style={{ fontSize: '0.85rem', color: '#7A6962' }}>Total Orders</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{rewardPoints}</div>
                      <div style={{ fontSize: '0.85rem', color: '#7A6962' }}>Reward Points</div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleUpdateProfile} style={{ padding: '1.75rem', borderRadius: '20px', backgroundColor: '#fff', border: '1px solid rgba(216, 27, 96, 0.1)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <h3 style={{ margin: 0 }}>Edit Account Details</h3>
                  {profileMessage && (
                    <div className="auth-status" style={{ margin: 0 }}>{profileMessage}</div>
                  )}
                  <div>
                    <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Full Name</label>
                    <input
                      type="text"
                      className="auth-input"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Email Address</label>
                    <input
                      type="email"
                      className="auth-input"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="auth-btn" style={{ width: 'auto', alignSelf: 'flex-start', padding: '10px 24px', margin: 0 }} disabled={profileSaving}>
                    {profileSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="dash-card">
              <div className="dash-header-welcome">
                <h1>Settings</h1>
                <p>Update your preferences and notifications.</p>
              </div>
              <div style={{ padding: '1.75rem', background: '#FFF9FB', borderRadius: '20px', border: '1px solid rgba(216, 27, 96, 0.1)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <h3 style={{ margin: '0 0 6px 0' }}>Account Session</h3>
                  <p style={{ margin: 0, color: '#7A6962', fontSize: '0.92rem' }}>
                    Signed in as <strong>{profile?.email || 'Customer'}</strong>. Your orders and profile are synced with MySQL.
                  </p>
                </div>
                <button className="auth-btn" onClick={handleLogout} style={{ maxWidth: 180, margin: 0 }}>
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 1.75C6.07 1.75 1.25 6.57 1.25 12.5C1.25 18.43 6.07 23.25 12 23.25C17.93 23.25 22.75 18.43 22.75 12.5C22.75 6.57 17.93 1.75 12 1.75ZM12 21.75C7.15 21.75 3.25 17.85 3.25 12.5C3.25 7.15 7.15 3.25 12 3.25C16.85 3.25 20.75 7.15 20.75 12.5C20.75 17.85 16.85 21.75 12 21.75Z" fill="#2F1B12"/>
      <path d="M12.75 6.25H11V13.25L16.05 16.2L16.8 14.91L12.75 12.45V6.25Z" fill="#2F1B12"/>
    </svg>
  );
}

export default UserDashboard;
