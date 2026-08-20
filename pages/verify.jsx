import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useRef, useEffect } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import AuthLayout from '../components/layout/AuthLayout';

export default function Verify() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index, value) => {
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next input
        if (value !== '' && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Move to previous input on backspace
        if (e.key === 'Backspace' && index > 0 && otp[index] === '') {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleVerify = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate verification delay
        setTimeout(() => {
            setIsLoading(false);
            router.push('/dashboard');
        }, 1500);
    };

    return (
        <AuthLayout
            title="Verify Account"
            metaTitle="Verify - BizPanel"
            metaDescription="Verify your email address."
        >
            <p className="text-gray-500 text-center mb-8">We've sent a 6-digit code to your email. Please enter it below.</p>

            <form onSubmit={handleVerify} className="space-y-8">
                <div className="flex justify-center gap-2 sm:gap-4">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            maxLength="1"
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl outline-none transition-all text-gray-900"
                            required
                        />
                    ))}
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer
                        ${isLoading ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'}
                    `}
                >
                    {isLoading ? 'Verifying...' : (
                        <>
                            Verify Email <FiArrowRight />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm mb-4">
                    Didn't receive the code?{' '}
                    <button className="font-bold text-black hover:underline cursor-pointer">
                        Resend Code
                    </button>
                </p>
                <Link href="/" className="font-bold text-gray-400 hover:text-black transition-colors text-sm">
                    Back to Login
                </Link>
            </div>
        </AuthLayout>
    );
}
