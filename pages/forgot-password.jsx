import Link from 'next/link';
import { useState } from 'react';
import { FiMail, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import AuthLayout from '../components/layout/AuthLayout';

export default function ForgotPassword() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleReset = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSent(true);
        }, 1500);
    };

    return (
        <AuthLayout
            title="Reset Password"
            metaTitle="Forgot Password - BizPanel"
            metaDescription="Reset your BizPanel account password."
        >
            {!isSent ? (
                <>
                    <p className="text-gray-500 text-center mb-8">Enter your email address and we'll send you a link to reset your password.</p>

                    <form onSubmit={handleReset} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Email Address</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-4 py-3 outline-none transition-all text-gray-900 placeholder-gray-400"
                                    required
                                />
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer
                                ${isLoading ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'}
                            `}
                        >
                            {isLoading ? 'Sending Link...' : (
                                <>
                                    Send Reset Link <FiArrowRight />
                                </>
                            )}
                        </button>
                    </form>
                </>
            ) : (
                <div className="text-center py-8">
                    <div className="w-16 h-16 bg-[#c3f53c] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#c3f53c]/30">
                        <FiCheckCircle size={32} className="text-black" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Check your email</h3>
                    <p className="text-gray-500 mb-8">We've sent a password reset link to your email address.</p>
                    <button
                        onClick={() => setIsSent(false)}
                        className="text-black font-bold hover:underline cursor-pointer"
                    >
                        Try another email
                    </button>
                </div>
            )}

            <div className="mt-8 text-center">
                <Link href="/" className="font-bold text-gray-500 hover:text-black transition-colors">
                    Back to Login
                </Link>
            </div>
        </AuthLayout>
    );
}
