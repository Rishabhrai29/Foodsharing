import { FoodDonation, Activity, Revenue } from '../types';

export const getDonations = (): FoodDonation[] => {
  return JSON.parse(localStorage.getItem('donations') || '[]');
};

export const saveDonation = (donation: Omit<FoodDonation, 'id' | 'createdAt'>): FoodDonation => {
  const donations = getDonations();
  const newDonation: FoodDonation = {
    ...donation,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  donations.push(newDonation);
  localStorage.setItem('donations', JSON.stringify(donations));
  
  // Log activity
  logActivity({
    type: 'donation_posted',
    description: `New food donation posted: ${donation.foodType}`,
    donationId: newDonation.id,
    userId: donation.restaurantId,
    userName: donation.restaurantName,
  });
  
  return newDonation;
};

export const updateDonation = (id: string, updates: Partial<FoodDonation>): void => {
  const donations = getDonations();
  const index = donations.findIndex(d => d.id === id);
  if (index !== -1) {
    donations[index] = { ...donations[index], ...updates };
    localStorage.setItem('donations', JSON.stringify(donations));
  }
};

export const getActivities = (): Activity[] => {
  return JSON.parse(localStorage.getItem('activities') || '[]');
};

export const logActivity = (activity: Omit<Activity, 'id' | 'timestamp'>): void => {
  const activities = getActivities();
  const newActivity: Activity = {
    ...activity,
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
  };
  
  activities.unshift(newActivity);
  // Keep only the last 100 activities
  if (activities.length > 100) {
    activities.splice(100);
  }
  
  localStorage.setItem('activities', JSON.stringify(activities));
};

export const getRevenues = (): Revenue[] => {
  return JSON.parse(localStorage.getItem('revenues') || '[]');
};

export const addRevenue = (revenue: Omit<Revenue, 'id' | 'timestamp'>): Revenue => {
  const revenues = getRevenues();
  const newRevenue: Revenue = {
    ...revenue,
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
  };
  
  revenues.unshift(newRevenue);
  localStorage.setItem('revenues', JSON.stringify(revenues));
  
  return newRevenue;
};

export const calculateBusinessMetrics = () => {
  const revenues = getRevenues();
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  
  const totalRevenue = revenues.reduce((sum, r) => sum + r.amount, 0);
  const monthlyRevenue = revenues
    .filter(r => new Date(r.timestamp) >= monthStart)
    .reduce((sum, r) => sum + r.amount, 0);
  
  const ngoSubscriptionRevenue = revenues
    .filter(r => r.type === 'ngo_subscription')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const affiliateSponsorshipRevenue = revenues
    .filter(r => r.type === 'affiliate_sponsorship')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const adRevenue = revenues
    .filter(r => r.type === 'ad_revenue')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const premiumFeaturesRevenue = revenues
    .filter(r => r.type === 'premium_features')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const activeNgoSubscribers = users.filter(u => u.role === 'ngo').length;
  const totalTransactions = revenues.length;
  const monthlyAdViews = 45000; // Hardcoded realistic value
  const affiliatePartners = 12; // Hardcoded realistic value
  
  return {
    totalRevenue,
    monthlyRevenue,
    ngoSubscriptionRevenue,
    affiliateSponsorshipRevenue,
    adRevenue,
    premiumFeaturesRevenue,
    activeNgoSubscribers,
    totalTransactions,
    monthlyAdViews,
    affiliatePartners,
  };
};

// Generate monthly NGO subscription revenue
export const generateNgoSubscriptionRevenue = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const ngos = users.filter((u: any) => u.role === 'ngo');
  
  // Monthly subscription fees for NGOs only
  ngos.forEach((user: any) => {
    addRevenue({
      type: 'ngo_subscription',
      amount: 49.99, // $49.99/month for NGOs
      description: `NGO Monthly Subscription - ${user.organization}`,
      userId: user.id,
    });
  });
};

// Generate affiliate sponsorship revenue
export const generateAffiliateSponsorshipRevenue = () => {
  // Hardcoded realistic affiliate partnerships
  const affiliateDeals = [
    { company: 'GreenTech Solutions', amount: 2500 },
    { company: 'EcoFriendly Packaging Co.', amount: 1800 },
    { company: 'Sustainable Foods Inc.', amount: 3200 },
    { company: 'Clean Energy Partners', amount: 2100 },
  ];
  
  affiliateDeals.forEach(deal => {
    addRevenue({
      type: 'affiliate_sponsorship',
      amount: deal.amount,
      description: `Affiliate Sponsorship - ${deal.company}`,
    });
  });
};

// Generate ad revenue
export const generateAdRevenue = () => {
  // Realistic ad revenue based on views and clicks
  const dailyAdRevenue = Math.floor(Math.random() * 50) + 150; // $150-200 per day
  
  addRevenue({
    type: 'ad_revenue',
    amount: dailyAdRevenue,
    description: `Daily Ad Revenue - ${new Date().toLocaleDateString()}`,
  });
};

// Initialize demo data
export const initializeDemoData = () => {
  if (!localStorage.getItem('demoInitialized')) {
    // Demo users
    const demoUsers = [
      {
        id: '1',
        email: 'admin@foodwaste.com',
        password: 'admin123',
        name: 'Admin User',
        role: 'admin',
        organization: 'Food Waste Management System'
      },
      {
        id: '2',
        email: 'restaurant@demo.com',
        password: 'restaurant123',
        name: 'John Smith',
        role: 'restaurant',
        organization: 'Green Bistro',
        phone: '+1-555-0123',
        address: '123 Food Street, City'
      },
      {
        id: '3',
        email: 'ngo@demo.com',
        password: 'ngo123',
        name: 'Sarah Johnson',
        role: 'ngo',
        organization: 'Hunger Relief Foundation',
        phone: '+1-555-0456',
        address: '456 Help Avenue, City'
      }
    ];
    
    localStorage.setItem('users', JSON.stringify(demoUsers));
    
    // Demo donations
    const demoDonations: FoodDonation[] = [
      {
        id: '1',
        restaurantId: '2',
        restaurantName: 'Green Bistro',
        foodType: 'Fresh Vegetables',
        quantity: 20,
        description: 'Mixed fresh vegetables including carrots, broccoli, and lettuce',
        expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        location: '123 Food Street, City',
        status: 'available',
        createdAt: new Date().toISOString(),
        imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop'
      },
      {
        id: '2',
        restaurantId: '2',
        restaurantName: 'Green Bistro',
        foodType: 'Prepared Meals',
        quantity: 15,
        description: 'Vegetarian pasta meals, ready to eat',
        expiryTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
        location: '123 Food Street, City',
        status: 'claimed',
        claimedBy: '3',
        claimedByName: 'Hunger Relief Foundation',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        imageUrl: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=800&h=600&fit=crop'
      }
    ];
    
    localStorage.setItem('donations', JSON.stringify(demoDonations));
    
    // Demo revenue data
    const demoRevenues: Revenue[] = [
      {
        id: '1',
        type: 'ngo_subscription',
        amount: 49.99,
        description: 'NGO Monthly Subscription - Hunger Relief Foundation',
        timestamp: new Date().toISOString(),
        userId: '3',
      },
      {
        id: '2',
        type: 'affiliate_sponsorship',
        amount: 2500.00,
        description: 'Affiliate Sponsorship - GreenTech Solutions',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '3',
        type: 'ad_revenue',
        amount: 185.50,
        description: 'Daily Ad Revenue - ' + new Date(Date.now() - 24 * 60 * 60 * 1000).toLocaleDateString(),
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '4',
        type: 'ad_revenue',
        amount: 167.25,
        description: 'Daily Ad Revenue - ' + new Date(Date.now() - 48 * 60 * 60 * 1000).toLocaleDateString(),
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '5',
        type: 'affiliate_sponsorship',
        amount: 1800.00,
        description: 'Affiliate Sponsorship - EcoFriendly Packaging Co.',
        timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '6',
        type: 'premium_features',
        amount: 99.99,
        description: 'Premium Features Upgrade - Green Bistro',
        timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        userId: '2',
      },
    ];
    
    localStorage.setItem('revenues', JSON.stringify(demoRevenues));
    localStorage.setItem('demoInitialized', 'true');
  }
};