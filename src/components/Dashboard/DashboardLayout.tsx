import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf, LogOut, User, BarChart3, Package, Users, Zap, Sprout, Recycle, DollarSign, TrendingUp } from 'lucide-react';
import { calculateBusinessMetrics } from '../../utils/storage';
import RestaurantDashboard from './RestaurantDashboard';
import NGODashboard from './NGODashboard';
import AdminDashboard from './AdminDashboard';

const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [businessMetrics, setBusinessMetrics] = useState<any>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const metrics = calculateBusinessMetrics();
    setBusinessMetrics(metrics);
    
    // Update metrics every 30 seconds
    const interval = setInterval(() => {
      const updatedMetrics = calculateBusinessMetrics();
      setBusinessMetrics(updatedMetrics);
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getDashboardComponent = () => {
    switch (user?.role) {
      case 'restaurant':
        return <RestaurantDashboard />;
      case 'ngo':
        return <NGODashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <div>Invalid user role</div>;
    }
  };

  const getDashboardIcon = () => {
    switch (user?.role) {
      case 'restaurant':
        return <Package className="h-5 w-5" />;
      case 'ngo':
        return <Users className="h-5 w-5" />;
      case 'admin':
        return <BarChart3 className="h-5 w-5" />;
      default:
        return <User className="h-5 w-5" />;
    }
  };

  const getRoleDisplayName = () => {
    switch (user?.role) {
      case 'restaurant':
        return 'Restaurant Portal';
      case 'ngo':
        return 'NGO Portal';
      case 'admin':
        return 'Admin Panel';
      default:
        return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">FoodShare</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-700">
                {getDashboardIcon()}
                <span className="font-medium">{getRoleDisplayName()}</span>
              </div>
              
              <div className="border-l border-gray-200 pl-4">
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                    <div className="text-xs text-gray-500">{user?.organization}</div>
                  </div>
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user?.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {getDashboardComponent()}
      </main>
    </div>
  );
};

export default DashboardLayout;