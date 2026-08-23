import React, { useState } from 'react'
import { 
  Menu, X, Home, Building2, LandPlot, Hammer, 
  Users, Star, MapPin, Phone, Mail, ChevronRight, 
  Heart, Shield, CheckCircle2, ArrowRight, Search,
  DollarSign, Briefcase, Key
} from 'lucide-react'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation - Keur-Immo Style */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <img 
                src="/logo.png" 
                alt="WELL-DONE REAL ESTATE Logo"
                className="h-10 w-10 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-lg flex items-center justify-center" style={{ display: 'none' }}>
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">WELL-DONE</h1>
                <p className="text-xs text-emerald-600 font-semibold">REAL ESTATE</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                + Post an ad
              </button>
              <button
                onClick={() => scrollToSection('properties')}
                className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 text-sm font-medium"
              >
                Sales
              </button>
              <button
                onClick={() => scrollToSection('properties')}
                className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 text-sm font-medium"
              >
                Rentals
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 text-sm font-medium"
              >
                Magazine
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 text-sm font-medium"
              >
                MY SPACE
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                + Post an ad
              </button>
              <button
                onClick={() => scrollToSection('properties')}
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 py-2 font-medium"
              >
                Sales
              </button>
              <button
                onClick={() => scrollToSection('properties')}
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 py-2 font-medium"
              >
                Rentals
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 py-2 font-medium"
              >
                Magazine
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 py-2 font-medium"
              >
                MY SPACE
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Keur-Immo Style with Image Background */}
      <section id="home" className="relative min-h-[40vh] flex items-center justify-center pt-16 overflow-hidden">
        <img
          src="https://cfbholding.com/wp-content/uploads/2025/03/1-1-1-1.webp"
          alt="Real Estate"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Real estate sales in Cameroon
          </h1>
          <p className="text-white/90 text-lg mb-8">
            Find your property to buy in Cameroon easily
          </p>
          <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by location, property type..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-emerald-500 text-lg"
                />
              </div>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors whitespace-nowrap">
                Search
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <button className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors">
                Purchase
              </button>
              <button className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors">
                Rental
              </button>
              <button className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors">
                Seasonal rental
              </button>
              <button className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors">
                Nine
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Property Listings Section - Keur-Immo Style */}
      <section id="properties" className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Real estate sales in Cameroon | All listings</h2>
          <p className="text-gray-500 text-sm mb-6">Last updated: {new Date().toLocaleDateString('en-GB')}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'AKWA: Plot of land for sale – 500 m²',
                location: 'Akwa, Douala',
                description: 'Strategic land opportunity in Akwa, near the city center. Titled and subdivided land with vehicle access and electricity available.',
                beds: 0,
                baths: 0,
                area: '500 m2',
                price: '15,000,000 FCFA',
                image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop'
              },
              {
                title: 'BONAPRISO: Duplex house for sale',
                location: 'Bonapriso, Douala',
                description: 'Magnificent modern 4-bedroom luxury duplex for sale in one of Douala\'s most sought-after neighborhoods. Spacious bedrooms, modern bathrooms, and high-quality amenities.',
                beds: 4,
                baths: 3,
                area: '325 m2',
                price: '45,000,000 FCFA',
                image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
              },
              {
                title: 'BEKOKO: Land for sale',
                location: 'Bekoko',
                description: 'Titled plot of land measuring 2,000 m² located in Bekoko. Flat and easily developable terrain with vehicle access. Ideal for residential construction.',
                beds: 0,
                baths: 0,
                area: '2,000 m2',
                price: '8,000,000 FCFA',
                image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop'
              },
              {
                title: 'BOMONO: Titled land for sale – 1,000 m2',
                location: 'Bomono',
                description: 'Ideal land for residential development, located 2km from the main road. The area has electricity, water, and a dense population. Title deed available.',
                beds: 0,
                baths: 0,
                area: '1,000 m2',
                price: '12,000,000 FCFA',
                image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop'
              },
              {
                title: 'DIBAMBA: Agricultural land for sale',
                location: 'Dibamba',
                description: 'Agricultural land of several hectares located in Dibamba. Fertile soil suitable for various agricultural activities. Accessible by vehicle.',
                beds: 0,
                baths: 0,
                area: '5,000 m2',
                price: '25,000,000 FCFA',
                image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop'
              },
              {
                title: 'MISSOLE: Apartment for sale',
                location: 'Missole, Douala',
                description: 'Modern 3-bedroom apartment in a quiet residential neighborhood. Well-maintained with parking space and security.',
                beds: 3,
                baths: 2,
                area: '120 m2',
                price: '18,000,000 FCFA',
                image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop'
              }
            ].map((property, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center relative">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-emerald-600 transition-colors">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3">{property.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span>{property.beds} Ch.</span>
                    <span>{property.baths} Bathrooms</span>
                    <span>{property.area}</span>
                  </div>
                  <p className="text-emerald-600 font-bold">{property.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Keur-Immo Style */}
      <section id="about" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Find your property to buy in Cameroon easily</h2>
          <p className="text-gray-600 mb-6">
            WELL-DONE REAL ESTATE, your trusted real estate partner in Cameroon. Founded in 2023 by Mireille Biloa, we specialize in property transactions, land sales, and construction services.
          </p>
          <div className="flex items-center gap-4 mb-6">
            <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm">Leave a Google review ☺️</a>
            <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm">Trustpilot</a>
          </div>
          
          <div className="border-t border-gray-200 pt-6 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick links</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <a href="#" className="text-gray-600 hover:text-emerald-600">Who are we?</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600">Legal notice</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600">Contact us</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600">Help</a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section - Keur-Immo Style */}
      <section id="newsletter" className="py-12 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Stay informed</h2>
          <p className="text-white/90 mb-6">
            To stay up-to-date with WELL-DONE REAL ESTATE news, you can subscribe to our newsletter and follow us on our social networks!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
            <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer - Keur-Immo Style */}
      <footer className="bg-gray-100 border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2023 – 2026 WELL-DONE REAL ESTATE. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>🇨🇲 CAMEROON</span>
              <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-600">Legal notice</a>
              <a href="#" className="hover:text-emerald-600">Contact us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
