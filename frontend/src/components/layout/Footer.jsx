import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, BookOpen } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                                <BookOpen size={20} />
                            </div>
                            <span className="font-bold text-xl text-primary tracking-tight">Shark Tutor</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Connecting parents with verified, top-rated home tutors. Flexible schedules, affordable pricing, and trusted professionals at your doorstep.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="text-gray-400 hover:text-primary transition-colors">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 tracking-wide text-sm uppercase">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link></li>
                            <li><Link to="/book-tutor" className="text-gray-600 hover:text-primary transition-colors">Book a Tutor</Link></li>
                            <li><Link to="/register-tutor" className="text-gray-600 hover:text-primary transition-colors">Become a Tutor</Link></li>
                            <li><Link to="/about" className="text-gray-600 hover:text-primary transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 tracking-wide text-sm uppercase">Support</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/faq" className="text-gray-600 hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link to="/contact" className="text-gray-600 hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link to="/privacy" className="text-gray-600 hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="text-gray-600 hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 tracking-wide text-sm uppercase">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3 text-gray-600">
                                <MapPin size={18} className="mt-0.5 text-accent shrink-0" />
                                <span>123 Learning Street, Knowledge City, India 560001</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-600">
                                <Phone size={18} className="text-accent shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-600">
                                <Mail size={18} className="text-accent shrink-0" />
                                <span>support@sharktutor.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} Shark Tutor. All rights reserved.
                    </p>
                    <p className="text-gray-400 text-sm">
                        Designed with <span className="text-red-500">♥</span> for Education
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
