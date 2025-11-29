import React, { useState, useEffect } from 'react';
import { getDonations, getActivities, getRevenues, calculateBusinessMetrics } from '../../utils/storage';
import { FoodDonation, Activity, User, Revenue } from '../../types';
import { Users, Package, TrendingUp, Clock, CheckCircle, AlertTriangle, BarChart3, Zap, Sprout, Recycle, DollarSign, CreditCard, Banknote } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [donations, setDonations] = useState<FoodDonation[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [revenues, setRevenues] = useState<Revenue[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [businessMetrics, setBusinessMetrics] = useState<any>(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'today' | 'week' | 'month'>('week');

  useEffect(() => {
    setDonations(getDonations());
    setActivities(getActivities());
    setRevenues(getRevenues());
    setBusinessMetrics(calculateBusinessMetrics());
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
  }, []);

  const filterByTimeframe = (items: any[], dateField: string) => {
    const now = new Date();
    let startDate: Date;

    switch (selectedTimeframe) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(0);
    }

    return items.filter(item => new Date(item[dateField]) >= startDate);
  };

  const filteredDonations = filterByTimeframe(donations, 'createdAt');
  const filteredActivities = filterByTimeframe(activities, 'timestamp');
  const filteredRevenues = filterByTimeframe(revenues, 'timestamp');

  // Statistics
  const totalDonations = donations.length;
  const availableDonations = donations.filter(d => d.status === 'available').length;
  const claimedDonations = donations.filter(d => d.status === 'claimed').length;
  const completedDonations = donations.filter(d => d.status === 'completed').length;
  
  const totalUsers = users.length;
  const restaurantUsers = users.filter(u => u.role === 'restaurant').length;
  const ngoUsers = users.filter(u => u.role === 'ngo').length;

  const totalQuantity = donations.reduce((sum, d) => sum + d.quantity, 0);
  const completedQuantity = donations.filter(d => d.status === 'completed').reduce((sum, d) => sum + d.quantity, 0);

  // Energy calculations
  const expiredDonations = donations.filter(d => new Date(d.expiryTime) < new Date());
  const energyPotential = expiredDonations.reduce((sum, d) => sum + (d.quantity * 0.3), 0);
  const fertilizerPotential = expiredDonations.reduce((sum, d) => sum + (d.quantity * 0.2), 0);

  // Recent activities
  const recentActivities = activities.slice(0, 10);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'claimed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'donation_posted': return <Package className="h-4 w-4 text-green-600" />;
      case 'donation_claimed': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'donation_completed': return <CheckCircle className="h-4 w-4 text-gray-600" />;
      default: return <Package className="h-4 w-4 text-gray-600" />;
    }
  };

  const getRevenueIcon = (type: string) => {
    switch (type) {
      case 'ngo_subscription': return <CreditCard className="h-4 w-4 text-blue-600" />;
      case 'affiliate_sponsorship': return <Users className="h-4 w-4 text-green-600" />;
      case 'ad_revenue': return <TrendingUp className="h-4 w-4 text-purple-600" />;
      case 'premium_features': return <Package className="h-4 w-4 text-orange-600" />;
      default: return <DollarSign className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-purple-100 text-lg">Monitor and manage the Food Waste Management system</p>
        
        {/* Energy Overview */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Zap className="h-6 w-6 text-yellow-300" />
              <div>
                <div className="font-semibold text-white">{Math.round(energyPotential)} kWh</div>
                <div className="text-xs text-purple-100">Biogas Potential</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Sprout className="h-6 w-6 text-green-300" />
              <div>
                <div className="font-semibold text-white">{Math.round(fertilizerPotential)} kg</div>
                <div className="text-xs text-purple-100">Fertilizer Potential</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Recycle className="h-6 w-6 text-blue-300" />
              <div>
                <div className="font-semibold text-white">{expiredDonations.length}</div>
                <div className="text-xs text-purple-100">Items for Conversion</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeframe Filter */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Analytics Overview</h2>
          <div className="flex space-x-2">
            {(['today', 'week', 'month'] as const).map((timeframe) => (
              <button
                key={timeframe}
                onClick={() => setSelectedTimeframe(timeframe)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedTimeframe === timeframe
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Donations</p>
              <p className="text-3xl font-bold text-green-600">{totalDonations}</p>
              <p className="text-xs text-gray-500">+{filteredDonations.length} this {selectedTimeframe}</p>
            </div>
            <Package className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-3xl font-bold text-blue-600">{totalUsers}</p>
              <p className="text-xs text-gray-500">{restaurantUsers} restaurants, {ngoUsers} NGOs</p>
            </div>
            <Users className="h-12 w-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Meals Saved</p>
              <p className="text-3xl font-bold text-orange-600">{completedQuantity}</p>
              <p className="text-xs text-gray-500">Total quantity distributed</p>
            </div>
            <TrendingUp className="h-12 w-12 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-3xl font-bold text-green-600">
                ${businessMetrics?.totalRevenue.toLocaleString() || '0'}
              </p>
              <p className="text-xs text-gray-500">+${filteredRevenues.reduce((sum, r) => sum + r.amount, 0).toLocaleString()} this {selectedTimeframe}</p>
            </div>
            <DollarSign className="h-12 w-12 text-green-500" />
          </div>
        </div>
      </div>

      {/* Revenue Breakdown */}
      {businessMetrics && (
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active NGO Subscribers</p>
                <p className="text-3xl font-bold text-blue-600">{businessMetrics.activeNgoSubscribers}</p>
                <p className="text-xs text-gray-500">Monthly subscribers</p>
              </div>
              <Users className="h-12 w-12 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">NGO Subscription Revenue</p>
                <p className="text-3xl font-bold text-blue-600">
                  ${businessMetrics.ngoSubscriptionRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Monthly recurring revenue</p>
              </div>
              <CreditCard className="h-12 w-12 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Affiliate Sponsorships</p>
                <p className="text-3xl font-bold text-purple-600">
                  ${businessMetrics.affiliateSponsorshipRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{businessMetrics.affiliatePartners} active partners</p>
              </div>
              <Users className="h-12 w-12 text-purple-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ad Revenue</p>
                <p className="text-3xl font-bold text-orange-600">
                  ${businessMetrics.adRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{businessMetrics.monthlyAdViews.toLocaleString()} monthly views</p>
              </div>

              <TrendingUp className="h-12 w-12 text-orange-500" />
            </div>
          </div>
        </div>
      )}

      {/* Business Performance */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-6">Revenue Overview</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">
                ${businessMetrics?.totalRevenue.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-blue-100">Total Revenue</div>
            </div>
            <DollarSign className="h-8 w-8 text-blue-300" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">
                ${businessMetrics?.monthlyRevenue.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-purple-100">Monthly Revenue</div>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-300" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">
                {businessMetrics?.activeNgoSubscribers || 0}
              </div>
              <div className="text-sm text-green-100">Active NGO Subscribers</div>
            </div>
            <CreditCard className="h-8 w-8 text-green-300" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">
                {businessMetrics?.monthlyAdViews.toLocaleString() || '0'}
              </div>
              <div className="text-sm text-yellow-100">Monthly Ad Views</div>
            </div>
            <BarChart3 className="h-8 w-8 text-yellow-300" />
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Donation Status */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Donation Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-700">Available</span>
              </div>
              <span className="text-2xl font-bold text-green-600">{availableDonations}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-gray-700">Claimed</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">{claimedDonations}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                <span className="font-medium text-gray-700">Completed</span>
              </div>
              <span className="text-2xl font-bold text-gray-600">{completedDonations}</span>
            </div>
          </div>
        </div>

        {/* User Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">User Distribution</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-700">Restaurants</span>
              </div>
              <span className="text-2xl font-bold text-green-600">{restaurantUsers}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-gray-700">NGOs</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">{ngoUsers}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="font-medium text-gray-700">Admins</span>
              </div>
              <span className="text-2xl font-bold text-purple-600">
                {users.filter(u => u.role === 'admin').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Recent Revenue</h3>
          </div>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {revenues.slice(0, 10).length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <DollarSign className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No revenue data</p>
              </div>
            ) : (
              revenues.slice(0, 10).map((revenue) => (
                <div key={revenue.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getRevenueIcon(revenue.type)}
                      <div className="flex-1">
                        <p className="text-gray-900 font-medium">${revenue.amount.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">{revenue.description}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span className="capitalize">{revenue.type.replace('_', ' ')}</span>
                          <span>•</span>
                          <span>{new Date(revenue.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Recent Activities</h3>
          </div>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {recentActivities.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Clock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No recent activities</p>
              </div>
            ) : (
              recentActivities.map((activity) => (
                <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    {getActivityIcon(activity.type)}
                    <div className="flex-1">
                      <p className="text-gray-900">{activity.description}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>by {activity.userName}</span>
                        <span>•</span>
                        <span>{new Date(activity.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Revenue Analytics Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Revenue Breakdown</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6 p-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {businessMetrics ? Math.round((businessMetrics.ngoSubscriptionRevenue / businessMetrics.totalRevenue) * 100) : 0}%
            </div>
            <div className="text-sm text-gray-600">NGO Subscription Revenue</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {businessMetrics ? Math.round((businessMetrics.adRevenue / businessMetrics.totalRevenue) * 100) : 0}%
            </div>
            <div className="text-sm text-gray-600">Ad Revenue</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 mb-2">
              {businessMetrics ? Math.round((businessMetrics.affiliateSponsorshipRevenue / businessMetrics.totalRevenue) * 100) : 0}%
            </div>
            <div className="text-sm text-gray-600">Affiliate Sponsorship Revenue</div>
          </div>
        </div>
      </div>

      {/* Recent Donations */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Recent Donations</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {donations.slice(0, 10).map((donation) => (
            <div key={donation.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h4 className="font-medium text-gray-900">{donation.foodType}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                      {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{donation.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>From: {donation.restaurantName}</span>
                    <span>Quantity: {donation.quantity}</span>
                    <span>Posted: {new Date(donation.createdAt).toLocaleDateString()}</span>
                  </div>
                  {donation.claimedByName && (
                    <p className="text-sm text-blue-600 mt-1">Claimed by: {donation.claimedByName}</p>
                  )}
                </div>
                {new Date(donation.expiryTime) < new Date() && donation.status === 'available' && (
                  <AlertTriangle className="h-5 w-5 text-orange-500" title="Expired" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;