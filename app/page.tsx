'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  MessageSquare, 
  Users, 
  Shield, 
  Bell, 
  Search, 
  ArrowRight, 
  Menu, 
  X, 
  Heart, 
  MessageCircle, 
  Bookmark,
  Sparkles,
  Info,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import Image from 'next/image';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#E07A5F] rounded-lg flex items-center justify-center">
              <Users className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#333]">LocalPips</span>
          </div>
          
          <div className="hidden md:flex items-center space-gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-[#E07A5F] transition-colors mx-4">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-[#E07A5F] transition-colors mx-4">How it Works</a>
            <a href="#ai-assistant" className="text-sm font-medium text-gray-600 hover:text-[#E07A5F] transition-colors mx-4">AI Assistant</a>
            <button className="ml-4 px-5 py-2 bg-[#E07A5F] text-white rounded-full text-sm font-semibold hover:bg-[#d16a50] transition-all shadow-sm">
              Join Now
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#features" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-600">Features</a>
              <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-600">How it Works</a>
              <a href="#ai-assistant" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-600">AI Assistant</a>
              <button className="w-full mt-4 px-5 py-3 bg-[#E07A5F] text-white rounded-xl text-base font-semibold">
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-[#E07A5F] uppercase bg-[#E07A5F]/10 rounded-full">
              Hyperlocal Community
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#333] leading-tight mb-6">
              Know what&apos;s happening <span className="text-[#E07A5F]">around you</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Connect with neighbors within a 5–10 km radius. Share updates, find lost items, and stay informed about your immediate surroundings in real-time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-[#E07A5F] text-white rounded-2xl font-bold text-lg hover:bg-[#d16a50] transition-all shadow-lg shadow-[#E07A5F]/20 flex items-center justify-center gap-2">
                Join Your Community <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-[#333] border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-[#E07A5F]/30 transition-all">
                Explore Nearby
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#E07A5F]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#3D405B]/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
};

const ProblemSolution = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-[#333] mb-4">The Neighborhood Gap</h2>
              <p className="text-gray-600 leading-relaxed">
                We know what&apos;s happening across the globe, but often have no clue what&apos;s happening three streets away. Traditional social media is too broad, and neighborhood groups are often cluttered or exclusive.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-red-50 rounded-2xl border border-red-100">
                <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="text-red-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-red-900">The Problem</h4>
                  <p className="text-sm text-red-700">Missing local alerts, lost pets, or community issues because there&apos;s no dedicated space for hyperlocal talk.</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 bg-green-50 rounded-2xl border border-green-100">
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-green-900">The Solution</h4>
                  <p className="text-sm text-green-700">Local Pips creates a 5-10km digital bubble where every post is relevant to your immediate physical location.</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-[#F8F9FA] rounded-[2rem] p-8 border border-gray-100 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">A</div>
                  <div>
                    <div className="font-bold text-[#333]">Anusha</div>
                    <div className="text-xs text-gray-400">3 days ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#E07A5F] font-bold text-sm">
                  <MapPin className="w-4 h-4" /> 0.01km
                </div>
              </div>
              <p className="text-[#333] mb-6 leading-relaxed">
                Has anyone seen a ginger cat near the main park? My neighbor lost hers this morning. 🐾
              </p>
              <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-400"><Heart className="w-5 h-5" /> 12</div>
                <div className="flex items-center gap-1.5 text-gray-400"><MessageCircle className="w-5 h-5" /> 4</div>
                <div className="flex items-center gap-1.5 text-gray-400 ml-auto"><Bookmark className="w-5 h-5" /></div>
              </div>
            </div>
            
            {/* Floating UI Element */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-2xl border border-gray-50 flex items-center gap-3 animate-bounce">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Bell className="text-[#E07A5F] w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase">New Alert</div>
                <div className="text-sm font-bold text-[#333]">Water supply update...</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Ask Your Neighbors",
      description: "Post updates, questions, or alerts directly to people living right next to you."
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Distance-Based Feed",
      description: "See exactly how far away a post was made. From 0.01km to 10km radius."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Direct Chat",
      description: "Found a lost item? Chat directly and securely with the person who posted it."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Anonymous Posting",
      description: "Share sensitive local issues or reports without revealing your identity."
    },
    {
      icon: <Bookmark className="w-6 h-6" />,
      title: "Smart Bookmarks",
      description: "Save important local updates or discussions to revisit them later."
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Local Filtering",
      description: "Filter your feed by distance (5km or 10km) to focus on what matters most."
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">Built for your neighborhood</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Everything you need to stay connected with your local community, simplified into one powerful app.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-[#E07A5F]/10 rounded-2xl flex items-center justify-center text-[#E07A5F] mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#333] mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Enable Location",
      description: "Allow the app to see your general area to connect you with the right community."
    },
    {
      number: "02",
      title: "View Nearby Posts",
      description: "Browse a real-time feed of updates from people within your 5-10km radius."
    },
    {
      number: "03",
      title: "Post Updates",
      description: "Share anything from local news to lost items or just a friendly neighborhood hello."
    },
    {
      number: "04",
      title: "Interact & Connect",
      description: "Like, reply, or chat directly with neighbors to build a stronger local bond."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">How it works</h2>
          <p className="text-gray-600">Getting started with Local Pips is as easy as walking to your mailbox.</p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white border-4 border-[#F8F9FA] rounded-full flex items-center justify-center mx-auto shadow-sm relative">
                <span className="text-[#E07A5F] font-black text-xl">{step.number}</span>
              </div>
              <h4 className="font-bold text-[#333] text-lg">{step.title}</h4>
              <p className="text-gray-500 text-sm px-4">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AIAssistant = () => {
  return (
    <section id="ai-assistant" className="py-24 bg-[#3D405B] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-white/10 rounded-full text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-4 h-4 text-yellow-400" /> Coming Soon
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Your neighborhood has a <span className="text-[#E07A5F]">new brain</span></h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Our upcoming AI Chatbot will help you search through months of local posts in seconds. Ask questions like &quot;Where was that plumber mentioned last week?&quot; or &quot;Are there any safety alerts in the north sector?&quot;
            </p>
            <ul className="space-y-4">
              {[
                "Instant local search & insights",
                "Summarized community discussions",
                "Smart safety alert tracking",
                "Local service recommendations"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-200">
                  <div className="w-5 h-5 bg-[#E07A5F] rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-3 h-3 text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl"
          >
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-[#E07A5F] rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none text-sm text-gray-200 max-w-[80%]">
                  Hey Pip! Was there any mention of a yoga class starting nearby?
                </div>
              </div>
              
              <div className="flex gap-4 flex-row-reverse">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-[#333]" />
                </div>
                <div className="bg-[#E07A5F] p-4 rounded-2xl rounded-tr-none text-sm text-white max-w-[80%] shadow-lg">
                  Yes! 2 days ago, Sarah (0.4km away) posted about a new morning yoga session at the Community Center starting this Monday. Would you like the link to the post?
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/10">
                <div className="bg-white/10 rounded-xl p-3 flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Ask your neighborhood AI...</span>
                  <div className="w-8 h-8 bg-[#E07A5F] rounded-lg flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E07A5F]/10 blur-[120px] -z-10" />
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#E07A5F] rounded-[3rem] p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-[#E07A5F]/30">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to meet your neighbors?</h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of people who are already making their neighborhoods safer, friendlier, and more connected.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-white text-[#E07A5F] rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all">
                Download App
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-[#3D405B] text-white rounded-2xl font-bold text-lg hover:bg-[#2F3248] transition-all">
                Join Web Community
              </button>
            </div>
          </div>
          
          {/* Abstract Patterns */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-64 h-64 border-8 border-white rounded-full" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 border-8 border-white rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#F8F9FA] pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#E07A5F] rounded-lg flex items-center justify-center">
                <Users className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#333]">LocalPips</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              The hyperlocal community app that brings neighbors together. Stay informed, stay safe, and stay connected.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-[#333] mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#E07A5F]">Features</a></li>
              <li><a href="#" className="hover:text-[#E07A5F]">How it Works</a></li>
              <li><a href="#" className="hover:text-[#E07A5F]">AI Assistant</a></li>
              <li><a href="#" className="hover:text-[#E07A5F]">Mobile App</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#333] mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#E07A5F]">About Us</a></li>
              <li><a href="#" className="hover:text-[#E07A5F]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#E07A5F]">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#E07A5F]">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#333] mb-6">Stay Local</h4>
            <p className="text-sm text-gray-500 mb-4">Subscribe to our neighborhood newsletter.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm w-full focus:outline-none focus:border-[#E07A5F]" />
              <button className="bg-[#E07A5F] text-white p-2 rounded-xl">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">© 2026 Local Pips. All rights reserved.</p>
          <div className="flex gap-6">
            {/* Social Icons Placeholder */}
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main Page ---

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <Features />
      <HowItWorks />
      <AIAssistant />
      <CTA />
      <Footer />
    </main>
  );
}
