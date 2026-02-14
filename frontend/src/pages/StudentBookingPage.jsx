import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../services/api';

const StudentBookingPage = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const onSubmit = async (data) => {
        setIsLoading(true);
        setStatus({ type: '', message: '' });

        try {
            // API call to backend
            const response = await api.post('/api/student-request/', data);

            setStatus({
                type: 'success',
                message: 'Booking request sent successfully! We will contact you shortly.'
            });
            reset();
        } catch (error) {
            console.error('Submission error:', error);
            setStatus({
                type: 'error',
                message: error.response?.data?.message || 'Something went wrong. Please try again later.'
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
                        Book a Home Tutor
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Tell us your requirements and we'll find the perfect tutor for you.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-8 sm:p-12">

                        {status.message && (
                            <div className={`mb-8 p-4 rounded-lg flex items-start gap-3 ${status.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                                {status.type === 'success' ? <CheckCircle className="shrink-0" /> : <AlertCircle className="shrink-0" />}
                                <p className="font-medium">{status.message}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* Parent Name */}
                                <Input
                                    label="Parent Name"
                                    placeholder="Enter parent's full name"
                                    {...register("parent_name", { required: "Parent name is required" })}
                                    error={errors.parentName?.message}
                                />

                                {/* Student Name */}
                                <Input
                                    label="Student Name"
                                    placeholder="Enter student's full name"
                                    {...register("student_name", { required: "Student name is required" })}
                                    error={errors.studentName?.message}
                                />

                                {/* Class */}
                                <Input
                                    label="Class / Grade"
                                    placeholder="e.g. Class 10, Class 5"
                                    {...register("class_level", { required: "Class is required" })}
                                    error={errors.classGrade?.message}
                                />

                                {/* Board */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Board</label>
                                    <select
                                        {...register("board", { required: "Board is required" })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-white"
                                    >
                                        <option value="">Select Board</option>
                                        <option value="CBSE">CBSE</option>
                                        <option value="ICSE">ICSE</option>
                                        <option value="State Board">State Board</option>
                                        <option value="IGCSE">IGCSE</option>
                                        <option value="IB">IB</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.board && <p className="mt-1 text-sm text-red-600">{errors.board.message}</p>}
                                </div>

                                {/* Subject */}
                                <Input
                                    label="Subjects Required"
                                    placeholder="e.g. Math, Science, English"
                                    {...register("subject", { required: "Subject is required" })}
                                    error={errors.subject?.message}
                                />

                                {/* Location */}
                                <Input
                                    label="Location / Area"
                                    placeholder="e.g. Indiranagar, Bangalore"
                                    {...register("location", { required: "Location is required" })}
                                    error={errors.location?.message}
                                />

                                {/* Preferred Time */}
                                <Input
                                    label="Preferred Time"
                                    placeholder="e.g. 5:00 PM - 7:00 PM"
                                    {...register("preferred_time", { required: "Preferred time is required" })}
                                    error={errors.preferredTime?.message}
                                />

                                {/* Budget */}
                                <Input
                                    label="Approx. Monthly Budget (₹)"
                                    type="number"
                                    placeholder="e.g. 5000"
                                    {...register("budget", { required: "Budget is required" })}
                                    error={errors.budget?.message}
                                />

                                {/* Contact Number */}
                                <Input
                                    label="Contact Number"
                                    type="tel"
                                    placeholder="10-digit mobile number"
                                    {...register("contact_number", {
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
                                    {...register("whatsapp_Number", {
                                        required: "WhatsApp number is required",
                                        pattern: { value: /^[0-9]{10}$/, message: "Invalid WhatsApp number" }
                                    })}
                                    error={errors.whatsappNumber?.message}
                                />

                            </div>

                            {/* Notes */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes (Optional)</label>
                                <textarea
                                    {...register("notes")}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary focus:border-primary h-32 resize-none"
                                    placeholder="Any specific requirements or details..."
                                />
                            </div>

                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    isLoading={isLoading}
                                    className="w-full text-lg py-4 font-bold shadow-lg hover:shadow-xl transition-all"
                                >
                                    {isLoading ? 'Submitting Request...' : 'Submit Booking Request'} <Send size={20} className="ml-2" />
                                </Button>
                                <p className="text-center text-xs text-gray-500 mt-4">
                                    By submitting this form, you agree to be contacted by our team regarding your tutor request.
                                </p>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentBookingPage;
