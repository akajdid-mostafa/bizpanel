import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import AuthLayout from '../components/layout/AuthLayout';

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <AuthLayout
      title="Welcome Back"
      metaTitle="Login - BizPanel"
      metaDescription="Login to your BizPanel account."
    >
      <p className="text-gray-500 text-center mb-8">Enter your credentials to access your account.</p>

      <form onSubmit={handleLogin} className="space-y-5">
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
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-gray-700">Password</label>
            <Link href="/forgot-password" className="text-xs font-bold text-gray-500 hover:text-black transition-colors">
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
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

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer
                        ${isLoading ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'}
                    `}
        >
          {isLoading ? 'Signing In...' : (
            <>
              Sign In <FiArrowRight />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm">
          Don't have an account?{' '}
          <Link href="/register" className="font-bold text-black hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
