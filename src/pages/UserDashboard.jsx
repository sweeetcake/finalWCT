import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { LayoutDashboard, ShoppingBag, Heart, User, Settings, Menu, Search, Bell, ChevronDown, LogOut } from 'lucide-react';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [ordersData, setOrdersData] = useState([]);
  const [favoriteCakes, setFavoriteCakes] = useState([]);
  const [reviewsData, setReviewsData] = useState([]);
  const [notificationsData, setNotificationsData] = useState([]);
  const [dashboardLoading, setDashboardLoading] = useState(true);

  const totalOrders = ordersData.length;
  const pendingOrders = ordersData.filter((order) => order.status?.toLowerCase() === 'pending').length;
  const favoriteCount = favoriteCakes.length;
  const rewardPoints = totalOrders * 15 + favoriteCount * 8;

  useEffect(() => {
    const currentUser = localStorage.getItem('sweetcake_user');
    if (currentUser !== 'customer') {
      navigate('/account');
      return;
    }

    const profileStr = localStorage.getItem('sweetcake_user_profile');
    if (profileStr) {
      try {
        setProfile(JSON.parse(profileStr));
      } catch (error) {
        setProfile(null);
      }
    }

    const loadUserDashboard = async () => {
      setDashboardLoading(true);
      try {
        const normalizedEmail = profile?.email?.toLowerCase();
        if (!normalizedEmail) {
          setOrdersData([]);
          setNotificationsData([]);
          setFavoriteCakes([]);
          setReviewsData([]);
          return;
        }

        const [ordersSnap, favoritesSnap, reviewsSnap, notificationsSnap] = await Promise.all([
          getDocs(query(collection(db, 'orders'), where('userEmail', '==', normalizedEmail))),
          getDocs(collection(db, 'favorites')),
          getDocs(collection(db, 'reviews')),
          getDocs(query(collection(db, 'notifications'), where('ownerEmail', '==', normalizedEmail), where('target', '==', 'user'))),
        ]);

        const fetchedOrders = ordersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        const fetchedFavorites = favoritesSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        const fetchedReviews = reviewsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        const fetchedNotifications = notificationsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

        setOrdersData(fetchedOrders);
        setFavoriteCakes(fetchedFavorites);
        setReviewsData(fetchedReviews);
        setNotificationsData(fetchedNotifications);
      } catch (error) {
        console.error('Firestore user dashboard load failed:', error);
        setOrdersData([]);
        setFavoriteCakes([]);
        setReviewsData([]);
        setNotificationsData([]);
      } finally {
        setDashboardLoading(false);
      }
    };

    loadUserDashboard();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Firebase sign-out failed:', error);
    }
    localStorage.removeItem('sweetcake_user');
    localStorage.removeItem('sweetcake_user_profile');
    navigate('/account');
  };

  return (
    <div className="dashboard-wrapper">
      <aside className="dash-sidebar">
        <div className="sidebar-logo">
          <LayoutDashboard />
          <span>SweetCake</span>
        </div>
        <ul className="sidebar-menu">
          <li>
            <button className={`sidebar-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
              <LayoutDashboard />Dashboard
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
              <ShoppingBag />My Orders
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
              <Heart />Favorite Cakes
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>
              <Bell />My Reviews
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
              <User />My Profile
            </button>
          </li>
          <li>
            <button className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
              <Settings />Settings
            </button>
          </li>
          <li className="sidebar-footer">
            <button className="sidebar-link" onClick={handleLogout}>
              <LogOut />Logout
            </button>
          </li>
        </ul>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => {}}>
              <Menu />
            </button>
            <div className="topbar-search">
              <Search />
              <input type="text" placeholder="Search cakes..." />
            </div>
          </div>
          <div className="topbar-right">
            <div className="notification-bell">
              <Bell />
              <span className="notification-badge">{notificationsData.length}</span>
            </div>
            <button className="user-profile-btn">
              <img src={profile?.photoURL} alt="Customer Avatar" className="profile-avatar" />
              <div className="profile-info">
                <span className="profile-name">{profile?.displayName || 'Customer'}</span>
                <span className="profile-role">Customer</span>
              </div>
              <ChevronDown />
            </button>
          </div>
        </header>

        <main className="dash-content">
          {activeTab === 'dashboard' && (
            <>
              <div className="dash-header-welcome">
                <h1>Welcome back, {profile?.displayName || 'Guest'}! 💕</h1>
                <p>Treat yourself to something sweet today!</p>
              </div>
              <div className="stats-grid">
                <div className="stat-card pink-theme">
                  <div className="stat-icon-box">
                    <ShoppingBag />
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
                    <Heart />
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
                        const displayPrice = order.subtotal != null ? `$${order.subtotal.toFixed(2)}` : order.price || order.total || '$0';
                        const displayName = order.orderName || firstItem.name || 'Cake Order';
                        const displayImage = order.orderImage || firstItem.img || `${import.meta.env.BASE_URL}images/3.jpg`;
                        const displayDate = order.orderDate || order.date || 'N/A';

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
                            <button className="fav-heart-btn"><Heart /></button>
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
                        ordersData.map((order) => (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.name}</td>
                            <td>{order.date || order.orderDate || 'N/A'}</td>
                            <td>{order.price || order.total || '$0'}</td>
                            <td><span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status || 'Pending'}</span></td>
                          </tr>
                        ))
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
              <div className="profile-card" style={{ padding: '2rem', borderRadius: '20px', backgroundColor: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <img src={profile?.photoURL} alt="Profile" style={{ width: 96, height: 96, borderRadius: '18px' }} />
                  <div>
                    <h2>{profile?.displayName || 'Customer'}</h2>
                    <p>{profile?.email || 'No email available'}</p>
                    <p className="status-badge delivered">Customer Account</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="dash-card">
              <div className="dash-header-welcome">
                <h1>Settings</h1>
                <p>Update your preferences and notifications.</p>
              </div>
              <div style={{ padding: '2rem', background: '#fff', borderRadius: '20px' }}>
                <p style={{ marginBottom: '1rem', color: '#7A6962' }}>This demo dashboard is read-only, but your login session is saved locally.</p>
                <button className="auth-btn" onClick={handleLogout} style={{ maxWidth: 180 }}>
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
