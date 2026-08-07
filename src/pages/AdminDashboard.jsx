import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Cookie, ShoppingCart, Users, TrendingUp, Settings, LogOut, Menu, Search, Bell, ChevronDown } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('sweetcake_user');
    localStorage.removeItem('sweetcake_user_profile');
    navigate('/account');
  };

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? 'open' : ''}`} id="adminSidebar">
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
              <span className="notification-badge"></span>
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
                    <span className="stat-label">All cakes</span>
                  </div>
                </div>
                <div className="stat-card orange-theme">
                  <div className="stat-icon-box">
                    <ShoppingCart />
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">156</span>
                    <span className="stat-label">This month</span>
                  </div>
                </div>
                <div className="stat-card purple-theme">
                  <div className="stat-icon-box">
                    <Users />
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">89</span>
                    <span className="stat-label">All time</span>
                  </div>
                </div>
                <div className="stat-card green-theme">
                  <div className="stat-icon-box">
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$</span>
                  </div>
                  <div className="stat-details">
                    <span className="stat-value">$4,560</span>
                    <span className="stat-label">This month</span>
                  </div>
                </div>
              </div>

              {/* Graphs & Tables Grid */}
              <div className="dashboard-grid-admin" style={{ gridTemplateColumns: '1fr' }}>
                {/* Recent Orders Table */}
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
                        <tr>
                          <td className="table-order-id">#1025</td>
                          <td>Sokun Thy</td>
                          <td>Chocolate Cake</td>
                          <td>$25</td>
                          <td><span className="status-badge pending">Pending</span></td>
                        </tr>
                        <tr>
                          <td className="table-order-id">#1024</td>
                          <td>Dara Kim</td>
                          <td>Strawberry Cake</td>
                          <td>$30</td>
                          <td><span className="status-badge preparing">Preparing</span></td>
                        </tr>
                        <tr>
                          <td className="table-order-id">#1023</td>
                          <td>Vutha Chhang</td>
                          <td>Red Velvet Cake</td>
                          <td>$28</td>
                          <td><span className="status-badge delivered">Delivered</span></td>
                        </tr>
                        <tr>
                          <td className="table-order-id">#1022</td>
                          <td>Bopha Lim</td>
                          <td>Cheese Cake</td>
                          <td>$22</td>
                          <td><span className="status-badge cancelled">Cancelled</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab !== 'dashboard' && (
            <div className="dash-header-welcome">
              <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
              <p>This section is under construction.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
