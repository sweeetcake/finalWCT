import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';
import { LayoutDashboard, Cookie, ShoppingCart, Users, TrendingUp, Settings, LogOut, Menu, Search, Bell, ChevronDown } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cakesData, setCakesData] = useState([]);
  const [ordersData, setOrdersData] = useState([]);
  const [customersData, setCustomersData] = useState([]);
  const [usersData, setUsersData] = useState([]);
  const [reviewsData, setReviewsData] = useState([]);
  const [notificationsData, setNotificationsData] = useState([]);
  const [loadingDashboardData, setLoadingDashboardData] = useState(true);
  const unreadNotificationCount = notificationsData.filter((item) => !item.read).length;

  const cakesFallbackData = [
    { id: 'C-1001', name: 'Chocolate Cake', category: 'Chocolate', price: '$25', available: true },
    { id: 'C-1002', name: 'Strawberry Cake', category: 'Fruit', price: '$30', available: true },
    { id: 'C-1003', name: 'Red Velvet Cake', category: 'Classic', price: '$28', available: false },
    { id: 'C-1004', name: 'Cheese Cake', category: 'Cheese', price: '$22', available: true },
  ];

  const ordersFallbackData = [
    { id: '#1025', customer: 'Sokun Thy', cake: 'Chocolate Cake', price: '$25', status: 'Pending' },
    { id: '#1024', customer: 'Dara Kim', cake: 'Strawberry Cake', price: '$30', status: 'Preparing' },
    { id: '#1023', customer: 'Vutha Chhang', cake: 'Red Velvet Cake', price: '$28', status: 'Delivered' },
    { id: '#1022', customer: 'Bopha Lim', cake: 'Cheese Cake', price: '$22', status: 'Cancelled' },
  ];

  const customersFallbackData = [
    { name: 'Sokun Thy', email: 'sokun@example.com', phone: '+855 12 345 678', tier: 'Gold', points: 420 },
    { name: 'Dara Kim', email: 'dara@example.com', phone: '+855 98 765 432', tier: 'Silver', points: 280 },
    { name: 'Vutha Chhang', email: 'vutha@example.com', phone: '+855 17 555 232', tier: 'Bronze', points: 145 },
    { name: 'Bopha Lim', email: 'bopha@example.com', phone: '+855 88 111 999', tier: 'Gold', points: 510 },
  ];

  const usersFallbackData = [
    { username: 'admin', email: 'admin@petcare.com', role: 'Admin' },
    { username: 'sokun', email: 'sokun@example.com', role: 'Customer' },
    { username: 'dara', email: 'dara@example.com', role: 'Customer' },
  ];

  const reviewsFallbackData = [
    { id: 'R-001', customer: 'Sokun Thy', message: 'The best cakes in Phnom Penh! Fast delivery and beautiful finish.', rating: 5 },
    { id: 'R-002', customer: 'Dara Kim', message: 'I loved the strawberry cake. Perfectly soft and not too sweet.', rating: 4 },
    { id: 'R-003', customer: 'Bopha Lim', message: 'Friendly support and the order arrived on time. Highly recommended.', rating: 5 },
  ];

  const notificationsFallbackData = [
    { id: 'N-001', title: 'New order received', message: 'A fresh order arrived and is waiting for review.', target: 'admin', read: false },
    { id: 'N-002', title: 'Low stock alert', message: 'One cake item is below the minimum stock threshold.', target: 'admin', read: true },
  ];

  useEffect(() => {
    const currentUser = localStorage.getItem('sweetcake_user');
    if (currentUser !== 'admin') {
      navigate('/account');
      return;
    }

    const loadDashboardData = async () => {
      setLoadingDashboardData(true);
      try {
        const [cakesSnap, ordersSnap, customersSnap, usersSnap, reviewsSnap, notificationsSnap] = await Promise.all([
          getDocs(collection(db, 'cakes')),
          getDocs(collection(db, 'orders')),
          getDocs(collection(db, 'customers')),
          getDocs(collection(db, 'users')),
          getDocs(collection(db, 'reviews')),
          getDocs(collection(db, 'notifications')),
        ]);

        setCakesData(cakesSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setOrdersData(ordersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setCustomersData(customersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setUsersData(usersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setReviewsData(reviewsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setNotificationsData(notificationsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Firestore dashboard load failed:', error);
        setCakesData(cakesFallbackData);
        setOrdersData(ordersFallbackData);
        setCustomersData(customersFallbackData);
        setUsersData(usersFallbackData);
        setReviewsData(reviewsFallbackData);
        setNotificationsData(notificationsFallbackData);
      } finally {
        setLoadingDashboardData(false);
      }
    };

    loadDashboardData();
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
      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? 'mobile-open' : ''}`} id="adminSidebar">
        <div className="sidebar-logo">
          <Cookie />
          <span>SweetCake</span>
        </div>
        <ul className="sidebar-menu">
          <li><button className={`sidebar-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard />Dashboard</button></li>
          <li><button className={`sidebar-link ${activeTab === 'cakes' ? 'active' : ''}`} onClick={() => setActiveTab('cakes')}><Cookie />Cakes</button></li>
          <li><button className={`sidebar-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}><ShoppingCart />Orders</button></li>
          <li><button className={`sidebar-link ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}><Users />Customers</button></li>
          <li><button className={`sidebar-link ${activeTab === 'sales' ? 'active' : ''}`} onClick={() => setActiveTab('sales')}><TrendingUp />Sales Summary</button></li>
          <li><button className={`sidebar-link ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}><Bell />Reviews</button></li>
          <li><button className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><Settings />Settings</button></li>
          <li className="sidebar-footer"><button className="sidebar-link" onClick={handleLogout}><LogOut />Logout</button></li>
        </ul>
      </aside>

      {/* Main Workspace */}
      <div className="dash-main">
        {/* Topbar */}
        <header className="dash-topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu />
            </button>
            <div className="topbar-search">
              <Search />
              <input type="text" placeholder="Search..." />
            </div>
          </div>
          <div className="topbar-right">
            <div className="notification-bell">
              <Bell />
              <span className="notification-badge">{unreadNotificationCount}</span>
            </div>
            <button className="user-profile-btn">
              <div className="profile-info">
                <span className="profile-name">Admin</span>
                <span className="profile-role">Administrator</span>
              </div>
              <ChevronDown />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="dash-content">
          {activeTab === 'dashboard' && (
            <>
              {/* Welcome */}
              <div className="dash-header-welcome">
                <h1>Dashboard</h1>
                <p>Welcome back, Admin! </p>
              </div>

              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card pink-theme">
                  <div className="stat-icon-box">
                    <Cookie />
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">25</span>
                    <span className="stat-label">Total Cakes</span>
                  </div>
                </div>
                <div className="stat-card orange-theme">
                  <div className="stat-icon-box">
                    <ShoppingCart />
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">156</span>
                    <span className="stat-label">Total Orders</span>
                  </div>
                </div>
                <div className="stat-card purple-theme">
                  <div className="stat-icon-box">
                    <Users />
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">89</span>
                    <span className="stat-label">Total Customers</span>
                  </div>
                </div>
                <div className="stat-card green-theme">
                  <div className="stat-icon-box">
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$</span>
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">$4,560</span>
                    <span className="stat-label">Total Sales</span>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid-admin" style={{ gridTemplateColumns: '1.2fr 0.8fr', gap: '24px' }}>
                <div className="dash-card">
                  <div className="card-header-flex">
                    <h3 className="card-title">Recent Orders</h3>
                    <button className="card-action-btn">View All</button>
                  </div>
                  <div className="table-responsive">
                    <table className="dash-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Cake</th>
                          <th>Price</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ordersData.map((order) => {
                          const firstItem = order.items?.[0] || {};
                          const customerName = order.customer || order.userName || order.userEmail || 'Unknown';
                          const itemName = order.cake || order.orderName || firstItem.name || 'Cake Order';
                          const priceValue = order.price || order.subtotal || order.total || 0;

                          return (
                            <tr key={order.id}>
                              <td className="table-order-id">{order.id}</td>
                              <td>{customerName}</td>
                              <td>{itemName}</td>
                              <td>{typeof priceValue === 'number' ? `$${priceValue.toFixed(2)}` : priceValue}</td>
                              <td><span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status || 'Pending'}</span></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="dash-card">
                  <div className="card-header-flex">
                    <h3 className="card-title">Sales Summary</h3>
                    <button className="card-action-btn">This Month</button>
                  </div>
                  <div className="chart-placeholder">
                    <div className="chart-legend-row">
                      <span>Orders Overview</span>
                      <span>+12.4%</span>
                    </div>
                    <div className="chart-line"></div>
                    <div className="sales-metrics-grid">
                      <div className="overview-card">
                        <span>Total Cakes</span>
                        <strong>25</strong>
                      </div>
                      <div className="overview-card">
                        <span>New Orders</span>
                        <strong>23</strong>
                      </div>
                      <div className="overview-card">
                        <span>Revenue</span>
                        <strong>$4.5k</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'cakes' && (
            <>
              <div className="dash-header-welcome">
                <h1>Cakes Inventory</h1>
                <p>Manage sweet products, descriptions, prices and catalog availability.</p>
              </div>
              <div className="dash-card">
                <div className="card-header-flex">
                  <h3 className="card-title">Cakes List</h3>
                  <button className="card-action-btn">Add New Cake</button>
                </div>
                <div className="table-responsive">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Available</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cakesData.map((cake) => (
                        <tr key={cake.id}>
                          <td>{cake.id}</td>
                          <td>{cake.name}</td>
                          <td>{cake.category}</td>
                          <td>{cake.price}</td>
                          <td>{cake.available ? 'Yes' : 'No'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <>
              <div className="dash-header-welcome">
                <h1>Manage Orders</h1>
                <p>View client bookings, total billings, track status and update order progression.</p>
              </div>
              <div className="dash-card">
                <div className="card-header-flex">
                  <h3 className="card-title">Bookings & Orders</h3>
                  <button className="card-action-btn">Refresh</button>
                </div>
                <div className="table-responsive">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Cake</th>
                        <th>Price</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordersData.map((order) => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.customer}</td>
                          <td>{order.cake}</td>
                          <td>{order.price}</td>
                          <td><span className={`status-badge ${order.status.toLowerCase()}`}>{order.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'customers' && (
            <>
              <div className="dash-header-welcome">
                <h1>Customers List</h1>
                <p>Manage customer directory, view loyalty points status, and membership tiers.</p>
              </div>
              <div className="dash-card">
                <div className="card-header-flex">
                  <h3 className="card-title">All Customers</h3>
                  <button className="card-action-btn">Add New Customer</button>
                </div>
                <div className="table-responsive">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>VIP Tier</th>
                        <th>Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customersData.map((customer) => (
                        <tr key={customer.email}>
                          <td>{customer.name}</td>
                          <td>{customer.email}</td>
                          <td>{customer.phone}</td>
                          <td>{customer.tier}</td>
                          <td>{customer.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'sales' && (
            <>
              <div className="dash-header-welcome">
                <h1>Sales Summary</h1>
                <p>Review revenue performance and manage user accounts.</p>
              </div>
              <div className="dashboard-grid-admin" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="dash-card">
                  <div className="card-header-flex">
                    <h3 className="card-title">Revenue Overview</h3>
                    <button className="card-action-btn">This Month</button>
                  </div>
                  <div style={{ height: '260px', borderRadius: '24px', background: 'linear-gradient(180deg, rgba(238, 136, 207, 0.12), rgba(255,255,255,0.9))', padding: '24px' }}>
                    <p style={{ color: 'var(--dash-text-sub)', marginBottom: '1rem' }}>Sales Summary</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px' }}>
                      <div style={{ padding: '18px', background: '#FFF', borderRadius: '18px', boxShadow: '0 8px 20px rgba(222, 141, 197, 0.12)' }}>
                        <p style={{ fontSize: '0.85rem', color: 'var(--dash-text-sub)' }}>Total Sales</p>
                        <h3 style={{ margin: '10px 0', fontSize: '1.75rem' }}>$4,560</h3>
                        <p style={{ color: 'var(--status-delivered-color)' }}>+12.4% vs last month</p>
                      </div>
                      <div style={{ padding: '18px', background: '#FFF', borderRadius: '18px', boxShadow: '0 8px 20px rgba(222, 141, 197, 0.12)' }}>
                        <p style={{ fontSize: '0.85rem', color: 'var(--dash-text-sub)' }}>Orders</p>
                        <h3 style={{ margin: '10px 0', fontSize: '1.75rem' }}>156</h3>
                        <p style={{ color: 'var(--status-preparing-color)' }}>Most orders on Thu</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="dash-card">
                  <div className="card-header-flex">
                    <h3 className="card-title">User Accounts</h3>
                  </div>
                  <div className="table-responsive">
                    <table className="dash-table">
                      <thead>
                        <tr>
                          <th>Username</th>
                          <th>Email</th>
                          <th>Role</th>
                        </tr>
                      </thead>
                      <tbody>
                        {usersData.map((user) => (
                          <tr key={user.email}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'reviews' && (
            <>
              <div className="dash-header-welcome">
                <h1>Reviews</h1>
                <p>Customer feedback and ratings for recent orders.</p>
              </div>
              <div className="dash-card" style={{ display: 'grid', gap: '16px' }}>
                {reviewsData.map((review) => (
                  <div key={review.id} style={{ padding: '18px', borderRadius: '20px', background: '#FCF8FA', border: '1px solid var(--dash-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
                      <div>
                        <h3 style={{ margin: 0, fontSize: '1rem' }}>{review.customer}</h3>
                        <p style={{ margin: 0, color: 'var(--dash-text-sub)' }}>{review.id}</p>
                      </div>
                      <span className="status-badge delivered" style={{ padding: '8px 14px' }}>{review.rating} ⭐</span>
                    </div>
                    <p style={{ margin: 0, color: 'var(--dash-text-main)' }}>{review.message}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <div className="dash-header-welcome">
                <h1>Settings</h1>
                <p>Configure dashboard preferences and admin profile details.</p>
              </div>
              <div className="dash-card">
                <h3 className="card-title">Admin Profile</h3>
                <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
                  <label style={{ fontWeight: 600 }}>Admin Username</label>
                  <input className="dropdown-select" value="Administrator" readOnly />
                  <label style={{ fontWeight: 600 }}>Notification Email Address</label>
                  <input className="dropdown-select" value="admin@petcare.com" readOnly />
                </div>
              </div>
              <div className="dash-card" style={{ marginTop: '1.5rem', border: '1px solid rgba(220, 53, 69, 0.2)' }}>
                <h3 className="card-title" style={{ color: '#dc3545' }}>Danger Zone</h3>
                <p style={{ color: 'var(--dash-text-sub)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  This demo app does not currently connect to Firestore. Use the admin dashboard safely for view-only management.
                </p>
                <button className="card-action-btn" style={{ color: '#dc3545', marginTop: '1rem' }}>
                  Clear Demo Data
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
