import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { authApi, adminApi, getToken, clearToken } from '../services/api';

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
  const [stats, setStats] = useState({
    total_cakes: 0,
    total_orders: 0,
    total_customers: 0,
    total_revenue: 0,
  });
  const [cakeModalOpen, setCakeModalOpen] = useState(false);
  const [editingCake, setEditingCake] = useState(null);
  const [cakeForm, setCakeForm] = useState({ name: '', category: 'Classic', price: '' });
  const [cakeSaving, setCakeSaving] = useState(false);
  const [cakeError, setCakeError] = useState('');
  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [customerForm, setCustomerForm] = useState({ name: '', email: '', password: '' });
  const [customerSaving, setCustomerSaving] = useState(false);
  const [customerError, setCustomerError] = useState('');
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
    const token = getToken();
    if (!token) {
      navigate('/account');
      return;
    }

    const loadDashboardData = async () => {
      setLoadingDashboardData(true);
      try {
        const meData = await authApi.me();
        if (!meData.user || meData.user.role !== 'admin') {
          navigate('/account');
          return;
        }

        const [statsData, cakes, orders, customers, reviews, notifications] = await Promise.all([
          adminApi.stats(),
          adminApi.cakes.list(),
          adminApi.orders.list(),
          adminApi.customers.list(),
          adminApi.reviews.list(),
          adminApi.notifications.list(),
        ]);

        if (statsData) setStats(statsData);
        setCakesData(Array.isArray(cakes) ? cakes : []);
        setOrdersData(Array.isArray(orders) ? orders : []);
        setCustomersData(Array.isArray(customers) ? customers : []);
        setUsersData(Array.isArray(customers) ? customers : []);
        setReviewsData(Array.isArray(reviews) ? reviews : []);
        setNotificationsData(Array.isArray(notifications) ? notifications : []);
      } catch (error) {
        console.error('Admin dashboard load failed:', error);
        if (error.status === 401 || error.status === 403) {
          clearToken();
          navigate('/account');
        }
      } finally {
        setLoadingDashboardData(false);
      }
    };

    loadDashboardData();
  }, [navigate]);

  const handleAddCake = () => {
    setEditingCake(null);
    setCakeForm({ name: '', category: 'Classic', price: '' });
    setCakeError('');
    setCakeModalOpen(true);
  };

  const handleEditCake = (cake) => {
    setEditingCake(cake);
    setCakeForm({
      name: cake.name || '',
      category: cake.category || 'Classic',
      price: String(cake.price ?? ''),
    });
    setCakeError('');
    setCakeModalOpen(true);
  };

  const handleSaveCake = async (e) => {
    e.preventDefault();
    setCakeError('');
    const price = parseFloat(cakeForm.price);
    if (!cakeForm.name.trim()) {
      setCakeError('Please enter a cake name.');
      return;
    }
    if (Number.isNaN(price) || price < 0) {
      setCakeError('Please enter a valid price.');
      return;
    }

    setCakeSaving(true);
    try {
      if (editingCake) {
        const res = await adminApi.cakes.update(editingCake.id, {
          name: cakeForm.name.trim(),
          category: cakeForm.category.trim() || 'Classic',
          price,
        });
        if (res?.cake) {
          setCakesData((prev) => prev.map((c) => (c.id === editingCake.id ? res.cake : c)));
        }
      } else {
        const res = await adminApi.cakes.create({
          name: cakeForm.name.trim(),
          category: cakeForm.category.trim() || 'Classic',
          price,
          is_available: true,
        });
        if (res?.cake) {
          setCakesData((prev) => [res.cake, ...prev]);
          setStats((prev) => ({ ...prev, total_cakes: (prev.total_cakes || 0) + 1 }));
        }
      }
      setCakeModalOpen(false);
    } catch (error) {
      setCakeError(error.message || 'Failed to save cake.');
    } finally {
      setCakeSaving(false);
    }
  };

  const handleDeleteCake = async (cake) => {
    if (!window.confirm(`Delete "${cake.name}"?`)) return;
    try {
      await adminApi.cakes.remove(cake.id);
      setCakesData((prev) => prev.filter((c) => c.id !== cake.id));
      setStats((prev) => ({ ...prev, total_cakes: Math.max(0, (prev.total_cakes || 1) - 1) }));
    } catch (error) {
      window.alert(error.message || 'Failed to delete cake.');
    }
  };

  const handleRefreshOrders = async () => {
    try {
      const orders = await adminApi.orders.list();
      setOrdersData(Array.isArray(orders) ? orders : []);
    } catch (error) {
      window.alert(error.message || 'Failed to refresh orders.');
    }
  };

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setCustomerForm({ name: '', email: '', password: '' });
    setCustomerError('');
    setCustomerModalOpen(true);
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setCustomerForm({
      name: customer.name || '',
      email: customer.email || '',
      password: '',
    });
    setCustomerError('');
    setCustomerModalOpen(true);
  };

  const handleSaveCustomer = async (e) => {
    e.preventDefault();
    setCustomerError('');
    if (!customerForm.name.trim() || !customerForm.email.trim()) {
      setCustomerError('Name and email are required.');
      return;
    }
    if (!editingCustomer && customerForm.password.length < 8) {
      setCustomerError('Password must be at least 8 characters.');
      return;
    }

    setCustomerSaving(true);
    try {
      if (editingCustomer) {
        const payload = {
          name: customerForm.name.trim(),
          email: customerForm.email.trim(),
        };
        if (customerForm.password) {
          payload.password = customerForm.password;
        }
        const res = await adminApi.customers.update(editingCustomer.id, payload);
        if (res?.customer) {
          setCustomersData((prev) => prev.map((c) => (c.id === editingCustomer.id ? res.customer : c)));
          setUsersData((prev) => prev.map((u) => (u.id === editingCustomer.id ? res.customer : u)));
        }
      } else {
        const res = await adminApi.customers.create({
          name: customerForm.name.trim(),
          email: customerForm.email.trim(),
          password: customerForm.password,
        });
        if (res?.customer) {
          setCustomersData((prev) => [res.customer, ...prev]);
          setUsersData((prev) => [res.customer, ...prev]);
          setStats((prev) => ({ ...prev, total_customers: (prev.total_customers || 0) + 1 }));
        }
      }
      setCustomerModalOpen(false);
    } catch (error) {
      setCustomerError(error.message || 'Failed to save customer.');
    } finally {
      setCustomerSaving(false);
    }
  };

  const handleDeleteCustomer = async (customer) => {
    if (!window.confirm(`Delete customer "${customer.name}"?`)) return;
    try {
      await adminApi.customers.remove(customer.id);
      setCustomersData((prev) => prev.filter((c) => c.id !== customer.id));
      setUsersData((prev) => prev.filter((u) => u.id !== customer.id));
      setStats((prev) => ({ ...prev, total_customers: Math.max(0, (prev.total_customers || 1) - 1) }));
    } catch (error) {
      window.alert(error.message || 'Failed to delete customer.');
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
      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? 'mobile-open' : ''}`} id="adminSidebar">
        <div className="sidebar-logo">
          
          <span>SweetCake</span>
        </div>
        <ul className="sidebar-menu">
          <li><button className={`sidebar-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>Dashboard</button></li>
          <li><button className={`sidebar-link ${activeTab === 'cakes' ? 'active' : ''}`} onClick={() => setActiveTab('cakes')}>Cakes</button></li>
          <li><button className={`sidebar-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>Orders</button></li>
          <li><button className={`sidebar-link ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}>Customers</button></li>
          <li><button className={`sidebar-link ${activeTab === 'sales' ? 'active' : ''}`} onClick={() => setActiveTab('sales')}>Sales Summary</button></li>
          <li><button className={`sidebar-link ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews</button></li>
          <li><button className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>Settings</button></li>
          <li className="sidebar-footer"><button className="sidebar-link" onClick={handleLogout}>Logout</button></li>
        </ul>
      </aside>

      {/* Main Workspace */}
      <div className="dash-main">
        {/* Topbar */}
        <header className="dash-topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              
            </button>
            <div className="topbar-search">
              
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
                    
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{stats.total_cakes ?? cakesData.length}</span>
                    <span className="stat-label">Total Cakes</span>
                  </div>
                </div>
                <div className="stat-card orange-theme">
                  <div className="stat-icon-box">
                    
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{stats.total_orders ?? ordersData.length}</span>
                    <span className="stat-label">Total Orders</span>
                  </div>
                </div>
                <div className="stat-card purple-theme">
                  <div className="stat-icon-box">
                    
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">{stats.total_customers ?? customersData.length}</span>
                    <span className="stat-label">Total Customers</span>
                  </div>
                </div>
                <div className="stat-card green-theme">
                  <div className="stat-icon-box">
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$</span>
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">${Number(stats.total_revenue ?? 0).toFixed(2)}</span>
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
                  <button type="button" className="card-action-btn" onClick={handleAddCake}>Add New Cake</button>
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
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cakesData.map((cake) => (
                        <tr key={cake.id}>
                          <td>{cake.id}</td>
                          <td>{cake.name}</td>
                          <td>{cake.category}</td>
                          <td>${Number(cake.price).toFixed(2)}</td>
                          <td>{cake.is_available ? 'Yes' : 'No'}</td>
                          <td style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="card-action-btn" onClick={() => handleEditCake(cake)}>Edit</button>
                            <button type="button" className="card-action-btn" onClick={() => handleDeleteCake(cake)}>Delete</button>
                          </td>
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
                  <button type="button" className="card-action-btn" onClick={handleRefreshOrders}>Refresh</button>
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
                        const customerName = order.customer_name || order.user?.name || order.customer || 'Customer';
                        const cakeName = firstItem.cake_name || order.cake || 'Cake Order';
                        const orderPrice = order.subtotal != null ? `$${Number(order.subtotal).toFixed(2)}` : order.price || '$0.00';

                        return (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{customerName}</td>
                            <td>{cakeName}</td>
                            <td>{orderPrice}</td>
                            <td><span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status}</span></td>
                          </tr>
                        );
                      })}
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
                  <button type="button" className="card-action-btn" onClick={handleAddCustomer}>Add New Customer</button>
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
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customersData.map((customer) => (
                        <tr key={customer.id || customer.email}>
                          <td>{customer.name}</td>
                          <td>{customer.email}</td>
                          <td>{customer.phone || '-'}</td>
                          <td>{customer.tier || 'Standard'}</td>
                          <td>{customer.points ?? 0}</td>
                          <td style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="card-action-btn" onClick={() => handleEditCustomer(customer)}>Edit</button>
                            <button type="button" className="card-action-btn" onClick={() => handleDeleteCustomer(customer)}>Delete</button>
                          </td>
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
      {cakeModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(47, 27, 18, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px',
          }}
          onClick={(e) => e.target === e.currentTarget && setCakeModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '24px',
              padding: '28px',
              width: '100%',
              maxWidth: '420px',
              boxShadow: '0 24px 60px rgba(47, 27, 18, 0.18)',
            }}
          >
            <h2 style={{ marginBottom: '6px' }}>{editingCake ? 'Edit Cake' : 'Add New Cake'}</h2>
            <p style={{ color: '#7A6962', fontSize: '0.9rem', marginBottom: '18px' }}>
              {editingCake ? 'Update cake details below.' : 'Enter the new cake details below.'}
            </p>
            {cakeError && <div className="auth-status" style={{ marginBottom: '12px' }}>{cakeError}</div>}
            <form onSubmit={handleSaveCake} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Cake Name</label>
                <input
                  type="text"
                  className="auth-input"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                  placeholder="e.g. Chocolate Truffle"
                  value={cakeForm.name}
                  onChange={(e) => setCakeForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Category</label>
                <select
                  className="auth-input"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                  value={cakeForm.category}
                  onChange={(e) => setCakeForm((prev) => ({ ...prev, category: e.target.value }))}
                >
                  <option value="Chocolate">Chocolate</option>
                  <option value="Fruit">Fruit</option>
                  <option value="Classic">Classic</option>
                </select>
              </div>
              <div>
                <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="auth-input"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                  placeholder="45.00"
                  value={cakeForm.price}
                  onChange={(e) => setCakeForm((prev) => ({ ...prev, price: e.target.value }))}
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" className="card-action-btn" onClick={() => setCakeModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="auth-btn" style={{ width: 'auto', padding: '10px 22px', margin: 0 }} disabled={cakeSaving}>
                  {cakeSaving ? 'Saving...' : editingCake ? 'Save Changes' : 'Add Cake'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {customerModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(47, 27, 18, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px',
          }}
          onClick={(e) => e.target === e.currentTarget && setCustomerModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '24px',
              padding: '28px',
              width: '100%',
              maxWidth: '420px',
              boxShadow: '0 24px 60px rgba(47, 27, 18, 0.18)',
            }}
          >
            <h2 style={{ marginBottom: '6px' }}>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
            <p style={{ color: '#7A6962', fontSize: '0.9rem', marginBottom: '18px' }}>
              {editingCustomer ? 'Update customer account details.' : 'Create a new customer account.'}
            </p>
            {customerError && <div className="auth-status" style={{ marginBottom: '12px' }}>{customerError}</div>}
            <form onSubmit={handleSaveCustomer} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Full Name</label>
                <input
                  type="text"
                  className="auth-input"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                  placeholder="Customer name"
                  value={customerForm.name}
                  onChange={(e) => setCustomerForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>Email Address</label>
                <input
                  type="email"
                  className="auth-input"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                  placeholder="customer@example.com"
                  value={customerForm.email}
                  onChange={(e) => setCustomerForm((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="auth-label" style={{ display: 'block', marginBottom: '6px' }}>
                  {editingCustomer ? 'New Password (optional)' : 'Password (min 8 chars)'}
                </label>
                <input
                  type="password"
                  className="auth-input"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E8D5D0' }}
                  placeholder="••••••••"
                  value={customerForm.password}
                  onChange={(e) => setCustomerForm((prev) => ({ ...prev, password: e.target.value }))}
                  required={!editingCustomer}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" className="card-action-btn" onClick={() => setCustomerModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="auth-btn" style={{ width: 'auto', padding: '10px 22px', margin: 0 }} disabled={customerSaving}>
                  {customerSaving ? 'Saving...' : editingCustomer ? 'Save Changes' : 'Add Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
