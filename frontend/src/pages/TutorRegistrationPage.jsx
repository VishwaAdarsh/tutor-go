import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, AlertCircle, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../services/api';

const TutorRegistrationPage = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const onSubmit = async (data) => {
        setIsLoading(true);
        setStatus({ type: '', message: '' });

        try {
            // API call to backend
            const response = await api.post('/api/tutor-registration', data);

            setStatus({
                type: 'success',
                message: 'Registration successful! Our team will verify your details and contact you.'
            });
            reset();
        } catch (error) {
            console.error('Registration error:', error);
            setStatus({
                type: 'error',
                message: error.response?.data?.message || 'Registration failed. Please try again.'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Become a Shark Tutor
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Join our community of expert educators. Share your knowledge and earn.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Trust Banner */}
                    <div className="bg-blue-50 p-4 border-b border-blue-100 flex items-center justify-center gap-2 text-primary font-medium text-sm">
                        <ShieldCheck size={20} />
                        All tutors go through a mandatory background verification process before approval.
                    </div>

                    <div className="p-8 sm:p-12">
                        {status.message && (
                            <div className={`mb-8 p-4 rounded-lg flex items-start gap-3 ${status.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                                {status.type === 'success' ? <CheckCircle className="shrink-0" /> : <AlertCircle className="shrink-0" />}
                                <p className="font-medium">{status.message}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* Full Name */}
                                <Input
                                    label="Full Name"
                                    placeholder="Enter your full name"
                                    {...register("fullName", { required: "Full name is required" })}
                                    error={errors.fullName?.message}
                                />

                                {/* Qualification */}
                                <Input
                                    label="Highest Qualification"
                                    placeholder="e.g. M.Sc Mathematics, B.Tech"
                                    {...register("qualification", { required: "Qualification is required" })}
                                    error={errors.qualification?.message}
                                />

                                {/* Experience */}
                                <Input
                                    label="Teaching Experience (Years)"
                                    type="number"
                                    placeholder="e.g. 5"
                                    {...register("experience", { required: "Experience is required" })}
                                    error={errors.experience?.message}
                                />

                                {/* Subjects */}
                                <Input
                                    label="Subjects You Teach"
                                    placeholder="e.g. Physics, Chemistry, Math"
                                    {...register("subjects", { required: "Subjects are required" })}
                                    error={errors.subjects?.message}
                                />

                                {/* Service Area */}
                                <Input
                                    label="Preferred Service Areas"
                                    placeholder="e.g. Koramangala, HSR Layout"
                                    {...register("serviceArea", { required: "Service area is required" })}
                                    error={errors.serviceArea?.message}
                                />

                                {/* Expected Fee */}
                                <Input
                                    label="Expected Fee (Per Hour/Month)"
                                    placeholder="e.g. 500/hr or 10000/month"
                                    {...register("expectedFee", { required: "Expected fee is required" })}
                                    error={errors.expectedFee?.message}
                                />

                                {/* Contact Number */}
                                <Input
                                    label="Contact Number"
                                    type="tel"
                                    placeholder="10-digit mobile number"
                                    {...register("contactNumber", {
                                        required: "Contact number is required",
                                        pattern: { value: /^[0-9]{10}$/, message: "Invalid contact number" }
                                    })}
                                    error={errors.contactNumber?.message}
                                />

                                {/* WhatsApp Number */}
                                <Input
                                    label="WhatsApp Number"
                                    type="tel"
                                    placeholder="10-digit WhatsApp number"
                                    {...register("whatsappNumber", {
                                        required: "WhatsApp number is required",
                                        pattern: { value: /^[0-9]{10}$/, message: "Invalid WhatsApp number" }
                                    })}
                                    error={errors.whatsappNumber?.message}
                                />

                                {/* Availability */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
                                    <select
                                        {...register("availability", { required: "Availability is required" })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-white"
                                    >
                                        <option value="">Select Availability</option>
                                        <option value="Weekdays">Weekdays</option>
                                        <option value="Weekends">Weekends</option>
                                        <option value="Both">Both Weekdays & Weekends</option>
                                    </select>
                                    {errors.availability && <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>}
                                </div>

                            </div>

                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    isLoading={isLoading}
                                    className="w-full text-lg py-4 font-bold shadow-lg hover:shadow-xl transition-all"
                                >
                                    {isLoading ? 'Submitting Registration...' : 'Register as Tutor'} <Send size={20} className="ml-2" />
                                </Button>
                                <p className="text-center text-xs text-gray-500 mt-4">
                                    By registering, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TutorRegistrationPage;
