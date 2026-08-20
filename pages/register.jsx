import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import AuthLayout from '../components/layout/AuthLayout';

export default function Register() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate registration delay
        setTimeout(() => {
            setIsLoading(false);
            router.push('/verify');
        }, 1500);
    };

    return (
        <AuthLayout
            title="Create Account"
            metaTitle="Register - BizPanel"
            metaDescription="Create your BizPanel account."
        >
            <p className="text-gray-500 text-center mb-8">Join us and start managing your business.</p>

            <form onSubmit={handleRegister} className="space-y-5">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-4 py-3 outline-none transition-all text-gray-900 placeholder-gray-400"
                            required
                        />
                        <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                </div>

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

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a password"
                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-12 py-3 outline-none transition-all text-gray-900 placeholder-gray-400"
                            required
                        />
                        <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <input type="checkbox" id="terms" className="mt-1 w-4 h-4 text-[#c3f53c] rounded border-gray-300 focus:ring-[#c3f53c]" required />
                    <label htmlFor="terms" className="text-sm text-gray-500">
                        I agree to the <Link href="#" className="text-black font-bold hover:underline">Terms of Service</Link> and <Link href="#" className="text-black font-bold hover:underline">Privacy Policy</Link>.
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer
                        ${isLoading ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'}
                    `}
                >
                    {isLoading ? 'Creating Account...' : (
                        <>
                            Sign Up <FiArrowRight />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm">
                    Already have an account?{' '}
                    <Link href="/" className="font-bold text-black hover:underline">
                        Sign In
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
