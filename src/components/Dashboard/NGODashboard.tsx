import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getDonations, updateDonation, logActivity } from '../../utils/storage';
import { FoodDonation } from '../../types';
import { Search, Clock, MapPin, Package, Calendar, CheckCircle, Eye, Zap, Leaf, CreditCard } from 'lucide-react';

const NGODashboard: React.FC = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState<FoodDonation[]>([]);
  const [filteredDonations, setFilteredDonations] = useState<FoodDonation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'claimed'>('available');
  const [selectedDonation, setSelectedDonation] = useState<FoodDonation | null>(null);

  useEffect(() => {
    const allDonations = getDonations();
    setDonations(allDonations);
  }, []);

  useEffect(() => {
    let filtered = donations;

    // Filter by status
    if (filterStatus === 'available') {
      filtered = filtered.filter(d => d.status === 'available');
    } else if (filterStatus === 'claimed') {
      filtered = filtered.filter(d => d.status === 'claimed' && d.claimedBy === user?.id);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(d =>
        d.foodType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.restaurantName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort by creation date (newest first)
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    setFilteredDonations(filtered);
  }, [donations, searchTerm, filterStatus, user?.id]);

  const handleClaim = (donationId: string) => {
    if (!user) return;

    const donation = donations.find(d => d.id === donationId);
    if (!donation) return;

    updateDonation(donationId, {
      status: 'claimed',
      claimedBy: user.id,
      claimedByName: user.organization,
    });

    logActivity({
      type: 'donation_claimed',
      description: `${donation.foodType} claimed by ${user.organization}`,
      donationId: donationId,
      userId: user.id,
      userName: user.organization,
    });

    setDonations(prev => prev.map(d =>
      d.id === donationId
        ? { ...d, status: 'claimed' as const, claimedBy: user.id, claimedByName: user.organization }
        : d
    ));
  };

  const handleComplete = (donationId: string) => {
    if (!user) return;

    const donation = donations.find(d => d.id === donationId);
    if (!donation) return;

    updateDonation(donationId, { status: 'completed' });

    logActivity({
      type: 'donation_completed',
      description: `${donation.foodType} pickup completed by ${user.organization}`,
      donationId: donationId,
      userId: user.id,
      userName: user.organization,
    });

    setDonations(prev => prev.map(d =>
      d.id === donationId ? { ...d, status: 'completed' as const } : d
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'claimed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isExpiringSoon = (expiryTime: string) => {
    const now = new Date();
    const expiry = new Date(expiryTime);
    const timeDiff = expiry.getTime() - now.getTime();
    const hoursDiff = timeDiff / (1000 * 3600);
    return hoursDiff <= 6 && hoursDiff > 0;
  };

  const availableCount = donations.filter(d => d.status === 'available').length;
  const claimedByUserCount = donations.filter(d => d.status === 'claimed' && d.claimedBy === user?.id).length;
  const completedByUserCount = donations.filter(d => d.status === 'completed' && d.claimedBy === user?.id).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-blue-100 text-lg">Find food donations for {user?.organization}</p>
        
        {/* Subscription Status */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CreditCard className="h-6 w-6 text-blue-300" />
              <div>
                <div className="font-semibold text-white">Premium NGO Subscription</div>
                <div className="text-sm text-blue-100">Access to priority donations & analytics</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-white">$49.99/mo</div>
              <div className="text-xs text-blue-100">Active Subscription</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Available</p>
              <p className="text-3xl font-bold text-green-600">{availableCount}</p>
            </div>
            <Package className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Your Claims</p>
              <p className="text-3xl font-bold text-blue-600">{claimedByUserCount}</p>
            </div>
            <Clock className="h-12 w-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-gray-600">{completedByUserCount}</p>
            </div>
            <CheckCircle className="h-12 w-12 text-gray-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search food donations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setFilterStatus('available')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'available'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Available
            </button>
            <button
              onClick={() => setFilterStatus('claimed')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'claimed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              My Claims
            </button>
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-gray-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
          </div>
        </div>
      </div>

      {/* Donations List */}
      <div className="grid gap-6">
        {filteredDonations.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No donations found</h3>
            <p className="text-gray-600">
              {filterStatus === 'available'
                ? "No available donations at the moment. Check back later!"
                : filterStatus === 'claimed'
                ? "You haven't claimed any donations yet."
                : "No donations match your search criteria."
              }
            </p>
          </div>
        ) : (
          filteredDonations.map((donation) => (
            <div
              key={donation.id}
              className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all ${
                isExpiringSoon(donation.expiryTime) && donation.status === 'available'
                  ? 'border-l-4 border-orange-500'
                  : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{donation.foodType}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                      {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                    </span>
                    {isExpiringSoon(donation.expiryTime) && donation.status === 'available' && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        Expires Soon!
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 mb-3">{donation.description}</p>
                  <p className="text-sm text-blue-600 font-medium mb-3">From: {donation.restaurantName}</p>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4" />
                      <span>Quantity: {donation.quantity}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Expires: {new Date(donation.expiryTime).toLocaleDateString()} at {new Date(donation.expiryTime).toLocaleTimeString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{donation.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>Posted: {new Date(donation.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Energy Potential for Expired Items */}
                  {new Date(donation.expiryTime) < new Date() && donation.status === 'available' && (
                    <div className="mb-4 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-yellow-600" />
                        <div className="text-sm">
                          <span className="font-medium text-gray-900">Energy Potential: </span>
                          <span className="text-gray-600">
                            ~{Math.round(donation.quantity * 0.3)} kWh biogas + {Math.round(donation.quantity * 0.2)} kg fertilizer
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-3">
                    <button
                      onClick={() => setSelectedDonation(donation)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm flex items-center space-x-2"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </button>
                    
                    {donation.status === 'available' && (
                      <button
                        onClick={() => handleClaim(donation.id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Claim Donation
                      </button>
                    )}
                    
                    {donation.status === 'claimed' && donation.claimedBy === user?.id && (
                      <button
                        onClick={() => handleComplete(donation.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                      >
                        Mark as Picked Up
                      </button>
                    )}
                  </div>
                </div>

                {donation.imageUrl && (
                  <img
                    src={donation.imageUrl}
                    alt={donation.foodType}
                    className="w-24 h-24 object-cover rounded-lg ml-4"
                  />
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Donation Details Modal */}
      {selectedDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Donation Details</h3>
              <button
                onClick={() => setSelectedDonation(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              {selectedDonation.imageUrl && (
                <img
                  src={selectedDonation.imageUrl}
                  alt={selectedDonation.foodType}
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">{selectedDonation.foodType}</h4>
                <p className="text-gray-600 mb-4">{selectedDonation.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Restaurant:</span>
                  <p className="text-gray-600">{selectedDonation.restaurantName}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Quantity:</span>
                  <p className="text-gray-600">{selectedDonation.quantity}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Best Before:</span>
                  <p className="text-gray-600">
                    {new Date(selectedDonation.expiryTime).toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedDonation.status)}`}>
                    {selectedDonation.status.charAt(0).toUpperCase() + selectedDonation.status.slice(1)}
                  </span>
                </div>
              </div>

              <div>
                <span className="font-medium text-gray-700">Pickup Location:</span>
                <p className="text-gray-600">{selectedDonation.location}</p>
              </div>

              <div className="flex space-x-3 pt-4">
                {selectedDonation.status === 'available' && (
                  <button
                    onClick={() => {
                      handleClaim(selectedDonation.id);
                      setSelectedDonation(null);
                    }}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Claim Donation
                  </button>
                )}
                
                {selectedDonation.status === 'claimed' && selectedDonation.claimedBy === user?.id && (
                  <button
                    onClick={() => {
                      handleComplete(selectedDonation.id);
                      setSelectedDonation(null);
                    }}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  >
                    Mark as Picked Up
                  </button>
                )}
                
                <button
                  onClick={() => setSelectedDonation(null)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NGODashboard;