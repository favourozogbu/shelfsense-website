'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <main className="min-h-screen">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Image 
                src="/images/logo.png" 
                alt="ShelfSense Logo" 
                width={40} 
                height={40}
                className="w-10 h-10"
              />
              <span className="text-2xl font-semibold text-gray-900">ShelfSense</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#problem" className="nav-link">Problem</a>
              <a href="#solution" className="nav-link">Solution</a>
              <a href="#how-it-works" className="nav-link">How It Works</a>
              <a href="#partners" className="nav-link">Partners</a>
              <a href="#contact" className="nav-link">Contact</a>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4 bg-white border-t">
              <a href="#problem" className="block nav-link">Problem</a>
              <a href="#solution" className="block nav-link">Solution</a>
              <a href="#how-it-works" className="block nav-link">How It Works</a>
              <a href="#partners" className="block nav-link">Partners</a>
              <a href="#contact" className="block nav-link">Contact</a>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="/images/volunteers.jpg"
            alt="Volunteers"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl py-20">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Image 
                  src="/images/logo.png" 
                  alt="ShelfSense Icon" 
                  width={32} 
                  height={32}
                  className="w-8 h-8"
                />
              </div>
              <span className="text-lg font-medium">Youth-Led Initiative</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              ShelfSense: Reducing Food Waste, One Shelf at a Time
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              Empowering communities to fight food waste through smart inventory management and local partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary text-center">
                Get Involved
              </a>
              <a href="#solution" className="btn-secondary text-center">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">The Problem We're Solving</h2>
            <p className="section-subheading">
              Food waste is one of the most pressing environmental and social challenges of our time, affecting our planet, economy, and communities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="stat-card text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-4xl font-bold text-primary mb-2">40%</h3>
              <h4 className="text-xl font-semibold mb-3">of food is wasted annually</h4>
              <p className="text-gray-600">
                Billions of pounds of food end up in landfills while communities face food insecurity.
              </p>
            </div>

            <div className="stat-card text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-4xl font-bold text-primary mb-2">$218B</h3>
              <h4 className="text-xl font-semibold mb-3">economic impact per year</h4>
              <p className="text-gray-600">
                Food waste represents a massive economic loss for businesses and communities.
              </p>
            </div>

            <div className="stat-card text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-4xl font-bold text-primary mb-2">1 in 8</h3>
              <h4 className="text-xl font-semibold mb-3">people face hunger</h4>
              <p className="text-gray-600">
                While perfectly good food goes to waste, many struggle to access nutritious meals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Solution: ShelfSense Platform</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                ShelfSense is a youth-led technology platform that connects grocery stores, restaurants, and food retailers with local communities to prevent food waste before it happens.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                By leveraging smart technology and community partnerships, we're creating a sustainable system that benefits businesses, reduces environmental impact, and feeds those in need.
              </p>
            </div>

            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl border-4 border-primary">
              <Image 
                src="/images/claw-machine.jpg"
                alt="Food inventory management"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <div className="feature-card">
              <div className="w-12 h-12 bg-primary-dark rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Smart Tracking</h3>
              <p className="text-gray-600 text-sm">
                Easy-to-use mobile app that helps businesses track inventory and expiration dates in real-time.
              </p>
            </div>

            <div className="feature-card">
              <div className="w-12 h-12 bg-primary-dark rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Proactive Alerts</h3>
              <p className="text-gray-600 text-sm">
                Automated notifications alert stores when products are nearing expiration, preventing waste.
              </p>
            </div>

            <div className="feature-card">
              <div className="w-12 h-12 bg-primary-dark rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Community Connect</h3>
              <p className="text-gray-600 text-sm">
                Direct connection to local food banks and charities to donate surplus food quickly.
              </p>
            </div>

            <div className="feature-card">
              <div className="w-12 h-12 bg-primary-dark rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Data Insights</h3>
              <p className="text-gray-600 text-sm">
                Analytics and reporting help businesses understand patterns and optimize ordering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How ShelfSense Works */}
      <section id="how-it-works" className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">How ShelfSense Works</h2>
            <p className="section-subheading text-gray-700">
              Our simple four-step process makes reducing food waste easy and efficient for businesses of all sizes.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="step-card relative">
              <div className="text-6xl font-bold text-gray-200 absolute top-4 left-4">01</div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 mt-8">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Sign Up</h3>
                <p className="text-gray-600">
                  Businesses download the ShelfSense app and create their inventory profile in minutes.
                </p>
              </div>
            </div>

            <div className="step-card relative">
              <div className="text-6xl font-bold text-gray-200 absolute top-4 left-4">02</div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 mt-8">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Track Inventory</h3>
                <p className="text-gray-600">
                  Staff scan products and input expiration dates, building a real-time inventory database.
                </p>
              </div>
            </div>

            <div className="step-card relative">
              <div className="text-6xl font-bold text-gray-200 absolute top-4 left-4">03</div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 mt-8">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Get Alerts</h3>
                <p className="text-gray-600">
                  ShelfSense runs AI analytics on your inventory data and generates custom weekly stocking data & alerts.
                </p>
              </div>
            </div>

            <div className="step-card relative">
              <div className="text-6xl font-bold text-gray-200 absolute top-4 left-4">04</div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 mt-8">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Get Shopper Feedback</h3>
                <p className="text-gray-600">
                  You get regular updates on what local shoppers want in stock from our user base of real every-day shoppers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Our Partners</h2>
            <p className="section-subheading">
              ShelfSense works with local grocery stores of all sizes, with plans to partner with restaurants and bakeries to create a sustainable food ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-2xl bg-white border border-gray-200">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Grocery Stores</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Grandiose
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Carrefour
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Loft Minimart
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-gray-200">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Supporters</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  UNESCO
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Nestle
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Youth Innovation Fund
                </li>
              </ul>
            </div>
          </div>

          {/* Partnership CTA */}
          <div className="bg-beige rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Want to Partner With Us?</h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              We're always looking for new partnerships to expand our impact. Whether you're a business, nonprofit, or funder, let's work together.
            </p>
            <a href="#contact" className="btn-green inline-block">
              Become a Partner
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Get In Touch</h2>
            <p className="section-subheading">
              Interested in partnering, learning more, or supporting our mission? We'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200">
              <div className="flex items-center space-x-3 mb-6">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h3 className="text-2xl font-bold">Send Us a Message</h3>
              </div>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Organization</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea 
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  ></textarea>
                </div>
                <button type="submit" className="btn-green w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-primary text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Email</p>
                      <p className="text-lg font-semibold">shelfsense.info@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Phone</p>
                      <p className="text-lg font-semibold">(971) 52-123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Location</p>
                      <p className="text-lg font-semibold">Dubai, UAE</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h3 className="text-xl font-bold mb-4">Office Hours</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-semibold">10:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-semibold">10:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image 
                  src="/images/logo.png" 
                  alt="ShelfSense Logo" 
                  width={32} 
                  height={32}
                  className="w-8 h-8"
                />
                <span className="text-xl font-bold">ShelfSense</span>
              </div>
              <p className="text-gray-400 text-sm">
                Youth-led initiative reducing food waste and feeding communities.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#problem" className="hover:text-white transition-colors">Problem</a></li>
                <li><a href="#solution" className="hover:text-white transition-colors">Solution</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#partners" className="hover:text-white transition-colors">Impact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Get Involved</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#partners" className="hover:text-white transition-colors">Partners</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Volunteer</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Donate</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>shelfsense.info@gmail.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <span>Community Center</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 ShelfSense. All rights reserved.</p>
            <p className="text-gray-400 text-sm flex items-center space-x-2 mt-4 md:mt-0">
              <span>Made with</span>
              <span className="text-green-400">💚</span>
              <span>by youth for the community</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
