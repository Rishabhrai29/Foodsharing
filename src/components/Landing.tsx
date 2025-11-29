import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Leaf, Phone, Mail, MapPin, CheckCircle, Award, Globe, Zap, Recycle, Sprout } from 'lucide-react';

const Landing: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">FoodShare</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-green-600 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-green-600 transition-colors">
                About Us
              </button>
              <button onClick={() => scrollToSection('mission')} className="text-gray-700 hover:text-green-600 transition-colors">
                Our Mission
              </button>
              <button onClick={() => scrollToSection('energy')} className="text-gray-700 hover:text-green-600 transition-colors">
                Energy Solutions
              </button>
              <button onClick={() => scrollToSection('activity')} className="text-gray-700 hover:text-green-600 transition-colors">
                Activity
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-green-600 transition-colors">
                Contact
              </button>
              <Link to="/auth" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Reducing Food Waste,
                <span className="text-green-600"> Feeding Hope</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Connect restaurants with surplus food to NGOs and volunteers who can distribute it to those in need. 
                Together, we can create a sustainable future where no food goes to waste.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth" className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 text-center font-semibold">
                  Join as Restaurant
                </Link>
                <Link to="/auth" className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 text-center font-semibold">
                  Join as Volunteer
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop" 
                alt="Food donation" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Heart className="h-8 w-8 text-red-500" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">10K+</div>
                    <div className="text-sm text-gray-600">Meals Saved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About FoodShare</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are a technology-driven platform dedicated to eliminating food waste while addressing hunger in our communities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop" 
                alt="Team working together" 
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Our Story</h3>
              <p className="text-gray-600 leading-relaxed">
                Founded in 2024, FoodShare emerged from a simple observation: while millions of people struggle with food insecurity, 
                tons of perfectly good food are wasted daily in restaurants and food establishments.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our platform bridges this gap by creating a seamless connection between food donors and organizations that can 
                distribute surplus food to those who need it most. We believe technology can be a powerful force for social good.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">500+</div>
                  <div className="text-sm text-gray-600">Registered Restaurants</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">200+</div>
                  <div className="text-sm text-gray-600">Partner NGOs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To create a world where no food goes to waste while ensuring no one goes hungry.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Environmental Impact</h3>
              <p className="text-gray-600">
                Reduce food waste and its environmental footprint by ensuring surplus food reaches those who need it.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Community Building</h3>
              <p className="text-gray-600">
                Foster connections between businesses and charitable organizations to build stronger communities.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Social Impact</h3>
              <p className="text-gray-600">
                Address food insecurity by making nutritious meals accessible to vulnerable populations.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Join Our Mission</h3>
                <p className="text-lg mb-6 opacity-90">
                  Whether you're a restaurant looking to reduce waste or an NGO wanting to help your community, 
                  we provide the tools and platform to make a real difference.
                </p>
                <Link to="/auth" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block">
                  Get Started Today
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <Globe className="h-12 w-12 mx-auto mb-3" />
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-sm opacity-80">Tons Saved</div>
                </div>
                <div className="text-center">
                  <Award className="h-12 w-12 mx-auto mb-3" />
                  <div className="text-2xl font-bold">100K+</div>
                  <div className="text-sm opacity-80">People Fed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Energy Solutions Section */}
      <section id="energy" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Energy from Food Waste</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              When food can't be rescued, we transform it into valuable resources like biogas and organic fertilizers, 
              creating a circular economy that benefits everyone.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=600&fit=crop" 
                alt="Biogas production facility" 
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold text-gray-900">Turning Waste into Energy</h3>
              <p className="text-gray-600 leading-relaxed">
                Our innovative approach ensures that even expired food doesn't go to waste. Through our partner facilities, 
                organic waste is converted into clean biogas for cooking and heating, while nutrient-rich compost helps 
                local farmers grow more food sustainably.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Zap className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Clean Biogas Production</h4>
                    <p className="text-sm text-gray-600">Converting organic waste into renewable cooking gas</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Sprout className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Organic Fertilizer</h4>
                    <p className="text-sm text-gray-600">Nutrient-rich compost for sustainable agriculture</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Recycle className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Circular Economy</h4>
                    <p className="text-sm text-gray-600">Creating value from waste in a sustainable cycle</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-xl text-center hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Biogas Generation</h3>
              <p className="text-gray-600 mb-4">
                Anaerobic digestion converts food waste into methane-rich biogas, providing clean cooking fuel for communities.
              </p>
              <div className="text-2xl font-bold text-yellow-600">2,500 m³</div>
              <div className="text-sm text-gray-500">Biogas produced monthly</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl text-center hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sprout className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Organic Fertilizer</h3>
              <p className="text-gray-600 mb-4">
                Composting transforms organic waste into nutrient-rich fertilizer, supporting local agriculture and food security.
              </p>
              <div className="text-2xl font-bold text-green-600">15 Tons</div>
              <div className="text-sm text-gray-500">Fertilizer produced monthly</div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl text-center hover:transform hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Recycle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Carbon Reduction</h3>
              <p className="text-gray-600 mb-4">
                Our waste-to-energy process significantly reduces methane emissions compared to traditional landfill disposal.
              </p>
              <div className="text-2xl font-bold text-blue-600">85%</div>
              <div className="text-sm text-gray-500">Carbon footprint reduction</div>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-8 md:p-12 text-white">
            <div className="text-center">
              <Zap className="h-16 w-16 mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-4">Complete Waste-to-Energy Cycle</h3>
              <p className="text-lg mb-8 opacity-90 max-w-3xl mx-auto">
                From food rescue to energy production, we ensure every piece of organic waste contributes to a sustainable future. 
                Join our network of restaurants, NGOs, and energy partners creating positive environmental impact.
              </p>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold mb-2">500+</div>
                  <div className="text-sm opacity-80">Partner Facilities</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">45K+</div>
                  <div className="text-sm opacity-80">Monthly Ad Views</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">12</div>
                  <div className="text-sm opacity-80">Affiliate Partners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Section */}
      <section id="activity" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Impact in Action</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how restaurants and NGOs are making a difference in communities across the country.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=400&h=250&fit=crop" 
                alt="Food distribution" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-500">Completed Today</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">500 Meals Distributed</h3>
                <p className="text-gray-600 text-sm">
                  Downtown Bistro partnered with City Food Bank to distribute fresh meals to 200 families.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=250&fit=crop" 
                alt="Volunteers packing food" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-500">This Week</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Fresh Produce Rescue</h3>
                <p className="text-gray-600 text-sm">
                  Green Market donated 200kg of fresh vegetables to local shelters across the city.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop" 
                alt="Community kitchen" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-500">Yesterday</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Kitchen Setup</h3>
                <p className="text-gray-600 text-sm">
                  Local restaurants provided ingredients for a community kitchen serving 100 people daily.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop" 
                alt="Food delivery" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-gray-500">In Progress</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Mobile Food Distribution</h3>
                <p className="text-gray-600 text-sm">
                  Food trucks delivering rescued meals to underserved neighborhoods every weekend.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop" 
                alt="Educational workshop" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-500">This Month</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Nutrition Workshops</h3>
                <p className="text-gray-600 text-sm">
                  Educational programs teaching families how to prepare nutritious meals with donated ingredients.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=250&fit=crop" 
                alt="Partnership meeting" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-500">New Partnership</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Corporate Collaboration</h3>
                <p className="text-gray-600 text-sm">
                  Major restaurant chain joins FoodShare, committing to zero food waste policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NGO Pricing Plans Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Join as an NGO Partner</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get premium access to food donations and help your community with our NGO subscription plan.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-blue-500">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white text-center">
                <h3 className="text-2xl font-bold mb-2">NGO Premium Plan</h3>
                <div className="text-4xl font-bold mb-2">$49.99</div>
                <div className="text-blue-100">per month</div>
              </div>
              
              <div className="px-8 py-8">
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Priority access to food donations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Advanced analytics and reporting</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Real-time donation notifications</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Bulk donation management tools</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">24/7 customer support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Impact tracking and certificates</span>
                  </div>
                </div>
                
                <Link 
                  to="/ngo-subscription" 
                  className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center block"
                >
                  Start Your NGO Journey
                </Link>
                
                <div className="mt-6 text-center">
                  <div className="text-sm text-gray-500 mb-2">Trusted by 200+ NGOs worldwide</div>
                  <div className="flex justify-center items-center space-x-4 text-xs text-gray-400">
                    <span>✓ Cancel anytime</span>
                    <span>✓ 30-day free trial</span>
                    <span>✓ No setup fees</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              <strong>Note:</strong> Restaurant registration and food donation posting is completely FREE
            </p>
            <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
              <Leaf className="h-5 w-5 text-green-600" />
              <span className="text-green-800 font-medium">Free for Food Donors • Premium for NGOs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to join our mission? Have questions? We'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Phone className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Phone</div>
                      <div className="text-gray-600">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600">contact@foodshare.org</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Address</div>
                      <div className="text-gray-600">123 Impact Street<br />San Francisco, CA 94105</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Office Hours</h4>
                <div className="text-gray-600 space-y-1">
                  <div>Monday - Friday: 9:00 AM - 6:00 PM</div>
                  <div>Saturday: 10:00 AM - 4:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-green-500" />
                <span className="text-xl font-bold">FoodShare</span>
              </div>
              <p className="text-gray-400">
                Connecting communities to reduce food waste and fight hunger together.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-white transition-colors">About Us</button>
                <button onClick={() => scrollToSection('mission')} className="block text-gray-400 hover:text-white transition-colors">Our Mission</button>
                <button onClick={() => scrollToSection('energy')} className="block text-gray-400 hover:text-white transition-colors">Energy Solutions</button>
                <Link to="/auth" className="block text-gray-400 hover:text-white transition-colors">Login</Link>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">For Partners</h4>
              <div className="space-y-2">
                <Link to="/auth" className="block text-gray-400 hover:text-white transition-colors">Restaurant Portal</Link>
                <Link to="/auth" className="block text-gray-400 hover:text-white transition-colors">NGO Portal</Link>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Resources</a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <div>+1 (555) 123-4567</div>
                <div>contact@foodshare.org</div>
                <div>San Francisco, CA</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FoodShare. All rights reserved. Built with ❤️ for a better world.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;