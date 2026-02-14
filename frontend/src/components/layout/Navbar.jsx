import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, UserPlus } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'For Parents', path: '/#parents' },
        { name: 'For Tutors', path: '/#tutors' },
    ];

    return (
        <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                                <BookOpen size={24} />
                            </div>
                            <span className="font-bold text-2xl text-primary tracking-tight">Shark Tutor</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-base font-medium transition-colors duration-200 ${isActive(link.path) ? 'text-primary' : 'text-gray-600 hover:text-primary'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex items-center gap-4 ml-4">
                            <Link to="/register-tutor">
                                <Button variant="ghost" className="text-sm px-4">Become a Tutor</Button>
                            </Link>
                            <Link to="/book-tutor">
                                <Button variant="primary" className="text-sm px-5 py-2.5 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
                                    Book a Tutor
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg animate-fadeIn">
                    <div className="px-4 pt-4 pb-6 space-y-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-blue-50 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 space-y-3 border-t border-gray-100 mt-4">
                            <Link
                                to="/register-tutor"
                                className="block w-full"
                                onClick={() => setIsOpen(false)}
                            >
                                <Button variant="outline" className="w-full justify-center">Become a Tutor</Button>
                            </Link>
                            <Link
                                to="/book-tutor"
                                className="block w-full"
                                onClick={() => setIsOpen(false)}
                            >
                                <Button variant="primary" className="w-full justify-center">Book a Tutor</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
