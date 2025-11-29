import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getDonations, saveDonation, updateDonation } from '../../utils/storage';
import { FoodDonation } from '../../types';
import { Plus, Clock, CheckCircle, X, Camera, MapPin, Calendar, Package, Zap, Leaf } from 'lucide-react';

const RestaurantDashboard: React.FC = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState<FoodDonation[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    description: '',
    expiryTime: '',
    location: user?.address || '',
    imageUrl: '',
  });

  useEffect(() => {
    if (user) {
      const allDonations = getDonations();
      const userDonations = allDonations.filter(d => d.restaurantId === user.id);
      setDonations(userDonations);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const newDonation = saveDonation({
      restaurantId: user.id,
      restaurantName: user.organization,
      foodType: formData.foodType,
      quantity: parseInt(formData.quantity),
      description: formData.description,
      expiryTime: formData.expiryTime,
      location: formData.location,
      status: 'available',
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop',
    });

    setDonations(prev => [newDonation, ...prev]);
    setFormData({
      foodType: '',
      quantity: '',
      description: '',
      expiryTime: '',
      location: user?.address || '',
      imageUrl: '',
    });
    setShowForm(false);
  };

  const handleCancel = (donationId: string) => {
    updateDonation(donationId, { status: 'completed' });
    setDonations(prev => prev.map(d => 
      d.id === donationId ? { ...d, status: 'completed' } : d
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

  const availableCount = donations.filter(d => d.status === 'available').length;
  const claimedCount = donations.filter(d => d.status === 'claimed').length;
  const completedCount = donations.filter(d => d.status === 'completed').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-green-100 text-lg">Manage your food donations from {user?.organization}</p>
        
        {/* Free Service Banner */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-green-300" />
              <div>
                <div className="font-semibold text-white">Free Service for Restaurants</div>
                <div className="text-sm text-green-100">Post unlimited donations at no cost</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-white">FREE</div>
              <div className="text-xs text-green-100">Always free for donors</div>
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
              <p className="text-sm font-medium text-gray-600">Claimed</p>
              <p className="text-3xl font-bold text-blue-600">{claimedCount}</p>
            </div>
            <Clock className="h-12 w-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-gray-600">{completedCount}</p>
            </div>
            <CheckCircle className="h-12 w-12 text-gray-500" />
          </div>
        </div>
      </div>

      {/* Add Donation Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Your Donations</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 shadow-lg"
        >
          <Plus className="h-5 w-5" />
          <span>Add Donation</span>
        </button>
      </div>

      {/* Add Donation Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Add Food Donation</h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Food Type
                </label>
                <input
                  type="text"
                  required
                  value={formData.foodType}
                  onChange={(e) => setFormData(prev => ({ ...prev, foodType: e.target.value }))}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., Fresh vegetables, Prepared meals, Bread"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity (servings/kg)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Number of servings or weight in kg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  placeholder="Brief description of the food items"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Best Before / Pickup By
                </label>
                <input
                  type="datetime-local"
                  required
                  value={formData.expiryTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, expiryTime: e.target.value }))}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  min={new Date().toISOString().slice(0, 16)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pickup Location
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Full address for pickup"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Add Donation
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Donations List */}
      <div className="grid gap-6">
        {donations.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No donations yet</h3>
            <p className="text-gray-600 mb-4">Start making a difference by posting your first food donation.</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Add Your First Donation
            </button>
          </div>
        ) : (
          donations.map((donation) => (
            <div key={donation.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{donation.foodType}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                      {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{donation.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-500">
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

                  {donation.status === 'claimed' && donation.claimedByName && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Claimed by:</strong> {donation.claimedByName}
                      </p>
                    </div>
                  )}
                </div>

                {donation.imageUrl && (
                  <img
                    src={donation.imageUrl}
                    alt={donation.foodType}
                    className="w-24 h-24 object-cover rounded-lg ml-4"
                  />
                )}
              </div>

              {donation.status === 'available' && (
                <div className="flex justify-end">
                  <button
                    onClick={() => handleCancel(donation.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm"
                  >
                    Cancel Donation
                  </button>
                </div>
              )}
              
              {/* Energy Conversion Notice for Expired Items */}
              {new Date(donation.expiryTime) < new Date() && donation.status === 'available' && (
                <div className="mt-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">Energy Conversion Available</h4>
                      <p className="text-xs text-gray-600 mt-1">
                        This expired food can be converted to biogas (~{Math.round(donation.quantity * 0.3)} kWh) 
                        and organic fertilizer (~{Math.round(donation.quantity * 0.2)} kg)
                      </p>
                    </div>
                    <button className="bg-yellow-600 text-white px-3 py-1 rounded text-xs hover:bg-yellow-700 transition-colors">
                      Convert to Energy
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RestaurantDashboard;