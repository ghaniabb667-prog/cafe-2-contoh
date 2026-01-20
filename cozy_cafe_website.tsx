import React, { useState, useEffect } from 'react';
import { Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Menu, X } from 'lucide-react';

const CafeWebsite = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2'
  });

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'menu', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle form submission
  const handleSubmit = () => {
    if (!formData.name || !formData.date || !formData.time) {
      alert('Please fill in all fields');
      return;
    }
    alert(`Reservation request submitted!\nName: ${formData.name}\nDate: ${formData.date}\nTime: ${formData.time}\nGuests: ${formData.guests}\n\nWe'll contact you soon to confirm.`);
    setFormData({ name: '', date: '', time: '', guests: '2' });
  };

  // Menu items data
  const menuItems = {
    coffee: [
      { name: 'Espresso', description: 'Rich and bold single shot', price: '$3.50' },
      { name: 'Cappuccino', description: 'Espresso with steamed milk foam', price: '$4.50' },
      { name: 'Latte', description: 'Smooth espresso with silky milk', price: '$4.75' },
      { name: 'Cold Brew', description: 'Slow-steeped, smooth & refreshing', price: '$4.25' }
    ],
    nonCoffee: [
      { name: 'Matcha Latte', description: 'Premium Japanese green tea', price: '$5.00' },
      { name: 'Chai Latte', description: 'Spiced tea with steamed milk', price: '$4.50' },
      { name: 'Hot Chocolate', description: 'Rich Belgian chocolate', price: '$4.00' },
      { name: 'Fresh Juice', description: 'Orange or apple, freshly squeezed', price: '$4.50' }
    ],
    food: [
      { name: 'Avocado Toast', description: 'Sourdough, smashed avocado, cherry tomatoes', price: '$8.50' },
      { name: 'Breakfast Bagel', description: 'Cream cheese, smoked salmon, capers', price: '$9.00' },
      { name: 'Grilled Sandwich', description: 'Turkey, cheese, fresh greens', price: '$10.00' },
      { name: 'Garden Salad', description: 'Mixed greens, seasonal vegetables', price: '$7.50' }
    ],
    dessert: [
      { name: 'Croissant', description: 'Buttery, flaky, fresh-baked', price: '$3.50' },
      { name: 'Chocolate Cake', description: 'Rich dark chocolate ganache', price: '$5.50' },
      { name: 'Lemon Tart', description: 'Tangy lemon curd, crisp pastry', price: '$5.00' },
      { name: 'Cookies', description: 'Chocolate chip or oatmeal raisin', price: '$2.50' }
    ]
  };

  // Gallery images (using placeholder colors)
  const galleryImages = [
    { id: 1, color: '#8B7355', label: 'Cozy Interior' },
    { id: 2, color: '#A0826D', label: 'Fresh Coffee' },
    { id: 3, color: '#6F5645', label: 'Outdoor Seating' },
    { id: 4, color: '#9C8373', label: 'Barista at Work' },
    { id: 5, color: '#7D6B5D', label: 'Pastry Display' },
    { id: 6, color: '#8E7968', label: 'Morning Vibes' }
  ];

  return (
    <div className="font-sans text-gray-800 bg-[#FAF8F5]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2 text-[#6F5645] font-bold text-xl hover:text-[#8B7355] transition-colors"
            >
              <Coffee size={28} />
              <span>Brewtiful</span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['home', 'about', 'menu', 'gallery', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize font-medium transition-colors ${
                    activeSection === section 
                      ? 'text-[#6F5645]' 
                      : 'text-gray-600 hover:text-[#8B7355]'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#6F5645]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              {['home', 'about', 'menu', 'gallery', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-4 py-2 capitalize font-medium text-gray-600 hover:text-[#6F5645] hover:bg-[#FAF8F5] rounded transition-colors"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(135deg, #8B7355 0%, #A0826D 100%)',
            opacity: 0.9
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            Fresh Coffee, Cozy Space
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-[#FAF8F5] opacity-90">
            Your favorite corner to work, relax, and savor quality coffee
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('menu')}
              className="px-8 py-4 bg-white text-[#6F5645] font-semibold rounded-lg hover:bg-[#FAF8F5] transform hover:scale-105 transition-all shadow-lg"
            >
              View Menu
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#6F5645] transform hover:scale-105 transition-all"
            >
              Visit Us
            </button>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            Welcome to Brewtiful, where every cup tells a story. We're more than just a café—we're a 
            community hub where friends meet, ideas flow, and great coffee fuels your day.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#6F5645] mb-12">
            Our Story
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#8B7355] rounded-full flex items-center justify-center mb-6">
                <Coffee size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#6F5645] mb-4">Quality Beans</h3>
              <p className="text-gray-600 leading-relaxed">
                We source only the finest beans from sustainable farms around the world, roasted to perfection 
                for that perfect cup every time.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#A0826D] rounded-full flex items-center justify-center mb-6">
                <MapPin size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#6F5645] mb-4">Cozy Space</h3>
              <p className="text-gray-600 leading-relaxed">
                Our thoughtfully designed space offers comfortable seating, natural light, and a warm 
                atmosphere perfect for work or relaxation.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#8E7968] rounded-full flex items-center justify-center mb-6">
                <Coffee size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#6F5645] mb-4">Friendly Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Our passionate baristas are dedicated to making your visit special, whether you're a regular 
                or stopping by for the first time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#6F5645] mb-16">
            Our Menu
          </h2>
          
          {/* Coffee */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-[#6F5645] mb-8">Coffee</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuItems.coffee.map((item, index) => (
                <div 
                  key={index}
                  className="bg-[#FAF8F5] p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all"
                >
                  <h4 className="text-xl font-bold text-[#6F5645] mb-2">{item.name}</h4>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  <p className="text-2xl font-bold text-[#8B7355]">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Non-Coffee */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-[#6F5645] mb-8">Non-Coffee</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuItems.nonCoffee.map((item, index) => (
                <div 
                  key={index}
                  className="bg-[#FAF8F5] p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all"
                >
                  <h4 className="text-xl font-bold text-[#6F5645] mb-2">{item.name}</h4>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  <p className="text-2xl font-bold text-[#8B7355]">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Food */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-[#6F5645] mb-8">Food</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuItems.food.map((item, index) => (
                <div 
                  key={index}
                  className="bg-[#FAF8F5] p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all"
                >
                  <h4 className="text-xl font-bold text-[#6F5645] mb-2">{item.name}</h4>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  <p className="text-2xl font-bold text-[#8B7355]">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dessert */}
          <div>
            <h3 className="text-3xl font-bold text-[#6F5645] mb-8">Dessert</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuItems.dessert.map((item, index) => (
                <div 
                  key={index}
                  className="bg-[#FAF8F5] p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all"
                >
                  <h4 className="text-xl font-bold text-[#6F5645] mb-2">{item.name}</h4>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  <p className="text-2xl font-bold text-[#8B7355]">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#6F5645] mb-16">
            Gallery
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="aspect-square rounded-2xl overflow-hidden hover:scale-105 transform transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
                style={{ backgroundColor: image.color }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <p className="text-white text-xl font-semibold">{image.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Reservation Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#6F5645] mb-16">
            Visit Us
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Reservation Form */}
            <div className="bg-[#FAF8F5] p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-[#6F5645] mb-6">Make a Reservation</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B7355] focus:outline-none focus:ring-2 focus:ring-[#8B7355]/20 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B7355] focus:outline-none focus:ring-2 focus:ring-[#8B7355]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Time</label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B7355] focus:outline-none focus:ring-2 focus:ring-[#8B7355]/20 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Number of Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B7355] focus:outline-none focus:ring-2 focus:ring-[#8B7355]/20 transition-all"
                  >
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-[#6F5645] text-white font-semibold py-4 rounded-lg hover:bg-[#8B7355] transform hover:scale-105 transition-all shadow-md"
                >
                  Reserve Table
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-[#FAF8F5] p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-[#6F5645] mb-6">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-[#8B7355] mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold text-gray-800">Address</p>
                      <p className="text-gray-600">123 Coffee Street, Brisbane QLD 4000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="text-[#8B7355] mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold text-gray-800">Phone</p>
                      <p className="text-gray-600">+61 7 1234 5678</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="text-[#8B7355] mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold text-gray-800">Email</p>
                      <p className="text-gray-600">hello@brewtiful.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-[#8B7355] mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold text-gray-800">Opening Hours</p>
                      <p className="text-gray-600">Mon - Fri: 7:00 AM - 8:00 PM</p>
                      <p className="text-gray-600">Sat - Sun: 8:00 AM - 9:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-[#FAF8F5] p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-[#6F5645] mb-6">Find Us</h3>
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Map Location</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#6F5645] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Coffee size={28} />
                <span className="font-bold text-xl">Brewtiful</span>
              </div>
              <p className="text-[#FAF8F5] opacity-90">
                Your favorite corner to work, relax, and savor quality coffee.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Opening Hours</h4>
              <p className="text-[#FAF8F5] opacity-90 mb-1">Monday - Friday</p>
              <p className="text-[#FAF8F5] mb-3">7:00 AM - 8:00 PM</p>
              <p className="text-[#FAF8F5] opacity-90 mb-1">Saturday - Sunday</p>
              <p className="text-[#FAF8F5]">8:00 AM - 9:00 PM</p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Instagram size={20} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Facebook size={20} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Twitter size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-[#FAF8F5] opacity-75">
              © 2026 Brewtiful Café. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default CafeWebsite;