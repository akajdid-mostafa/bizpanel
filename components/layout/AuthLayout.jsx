import Head from 'next/head';
import { FiHexagon } from 'react-icons/fi';

export default function AuthLayout({ children, title, metaTitle, metaDescription }) {
    return (
        <>
            <Head>
                <title>{metaTitle || 'BizPanel'}</title>
                <meta name="description" content={metaDescription || 'BizPanel Dashboard'} />
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            </Head>

            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-[#c3f53c]">
                                <FiHexagon size={24} fill="#c3f53c" />
                            </div>
                            <span className="text-2xl font-bold text-gray-900 tracking-tight">BizPanel</span>
                        </div>
                    </div>

                    {/* Card */}
                    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
                        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">{title}</h1>
                        {children}
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} BizPanel. All rights reserved.
                    </div>
                </div>
            </div>
        </>
    );
}
