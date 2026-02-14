import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Clock, IndianRupee, BookOpen, Star, ChevronRight } from 'lucide-react';
import Button from '../components/ui/Button';

const LandingPage = () => {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-blue-50 to-white pt-20 pb-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-100/30 -skew-x-12 transform origin-top translate-x-32"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 animate-fadeIn">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-primary font-medium text-sm">
                                <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                                #1 Trusted Home Typography Platform
                            </div>
                            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                                Book Trusted <span className="text-primary">Home Tutors</span> in Minutes
                            </h1>
                            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                                Verified tutors. Flexible schedules. Personalized learning at your doorstep. Unlock your child's potential today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link to="/book-tutor">
                                    <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                                        Book a Tutor
                                    </Button>
                                </Link>
                                <Link to="/register-tutor">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4 hover:bg-white/80">
                                        Register as Tutor
                                    </Button>
                                </Link>
                            </div>
                            <div className="pt-8 flex items-center gap-8 text-gray-500 text-sm font-medium">
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={18} className="text-accent" /> Verified Tutors
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={18} className="text-accent" /> Best Prices
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={18} className="text-accent" /> 24/7 Support
                                </div>
                            </div>
                        </div>

                        <div className="relative lg:block">
                            {/* Abstract Illustration Placeholder */}
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white/50 backdrop-blur-xl border border-white/50 p-6 z-10 transform rotate-2 hover:rotate-0 transition-all duration-500">
                                <div className="bg-gradient-to-tr from-primary to-blue-600 rounded-xl h-96 flex items-center justify-center text-white p-10 text-center">
                                    <div>
                                        <BookOpen size={64} className="mx-auto mb-6 opacity-80" />
                                        <h3 className="text-3xl font-bold mb-2">Expert Learning</h3>
                                        <p className="text-blue-100 mb-6">Connect with the best minds.</p>

                                        <div className="bg-white/10 rounded-lg p-4 backdrop-blur-md inline-block">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-yellow-800">A+</div>
                                                <div className="text-left">
                                                    <div className="text-sm font-bold text-white">Student Success</div>
                                                    <div className="text-xs text-blue-100">Guaranteed Results</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10"></div>
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Getting a quality home tutor has never been easier. Just 3 simple steps.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: BookOpen, title: "1. Select Subject", desc: "Choose from a wide range of subjects and grades." },
                            { icon: Clock, title: "2. Book a Tutor", desc: "Pick a time that works for you. We handle the rest." },
                            { icon: Shield, title: "3. Learn at Home", desc: "A verified tutor comes to your doorstep. Safe & secure." }
                        ].map((step, index) => (
                            <div key={index} className="group p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <step.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Parents Trust Us</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">We prioritize safety, quality, and results above everything else.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Verified Tutors", desc: "Strict background checks and qualification verification for every tutor.", icon: Shield },
                            { title: "Flexible Scheduling", desc: "Book sessions at your convenience. Weekends or weekdays.", icon: Clock },
                            { title: "Affordable Pricing", desc: "Transparent pricing with no hidden fees. Value for money.", icon: IndianRupee },
                            { title: "Background Checks", desc: "Police verification ensures complete peace of mind for parents.", icon: CheckCircle },
                            { title: "Expert Faculty", desc: "Tutors from top universities and schools with proven track records.", icon: Star },
                            { title: "Safe Platform", desc: "Secure payments and data protection. Your safety is our priority.", icon: Shield },
                        ].map((feature, i) => (
                            <div key={i} className="flex p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                                <div className="flex-shrink-0 mr-4">
                                    <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center text-accent">
                                        <feature.icon size={24} />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">What Parents Say</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Priya Sharma", role: "Parent, Class 10 Student", text: "Shark Tutor helped my son improve his Math score significantly. The tutor was punctual and very distinct in his teaching method." },
                            { name: "Rahul Verma", role: "Parent, Class 6 Student", text: "Found a reliable English tutor within 2 hours. The verification process gave us peace of mind. Highly recommended!" },
                            { name: "Anjali Gupta", role: "Parent, Class 12 Student", text: "Excellent service. The tutor was knowledgeable and helped with competitive exam preparation as well. Great platform." }
                        ].map((testimonial, i) => (
                            <div key={i} className="bg-gray-50 p-8 rounded-2xl relative">
                                <div className="text-accent mb-4">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} className="inline-block fill-current" />)}
                                </div>
                                <p className="text-gray-700 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <span className="text-gray-500 text-sm">{testimonial.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Ready to Start Learning?</h2>
                            <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">Join hundreds of happy parents and students. Book your first session today.</p>
                            <Link to="/book-tutor">
                                <Button variant="secondary" size="lg" className="text-lg px-10 py-4 font-bold tracking-wide shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all">
                                    Book a Tutor Now <ChevronRight className="ml-2" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default LandingPage;
