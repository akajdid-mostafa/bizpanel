import Layout from '../../components/layout/Layout';
import Link from 'next/link';
import { FiSearch, FiBook, FiUser, FiCreditCard, FiTruck, FiChevronRight } from 'react-icons/fi';

export default function Help() {
    const categories = [
        { id: 'getting-started', title: "Getting Started", icon: FiBook, description: "Learn the basics of using BizPanel.", color: "bg-blue-100 text-blue-600" },
        { id: 'account-profile', title: "Account & Profile", icon: FiUser, description: "Manage your account settings.", color: "bg-purple-100 text-purple-600" },
        { id: 'billing-payments', title: "Billing & Payments", icon: FiCreditCard, description: "Understand your invoices and payments.", color: "bg-green-100 text-green-600" },
        { id: 'shipping-delivery', title: "Shipping & Delivery", icon: FiTruck, description: "Track orders and shipping info.", color: "bg-orange-100 text-orange-600" },
    ];

    const faqs = [
        { id: 'reset-password', title: "How do I reset my password?" },
        { id: 'change-plan', title: "Can I change my subscription plan?" },
        { id: 'find-invoices', title: "Where can I find my invoices?" },
        { id: 'contact-support', title: "How do I contact support?" },
    ];

    return (
        <Layout
            title="Help Center"
            metaTitle="Help - BizPanel"
            metaDescription="Get help and support."
        >
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">How can we help you?</h2>
                    <div className="relative max-w-xl mx-auto">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            className="w-full bg-white pl-12 pr-4 py-4 rounded-2xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-[#c3f53c] focus:border-[#c3f53c] outline-none transition-all text-lg text-gray-900 placeholder-gray-500"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {categories.map((cat) => (
                        <Link href={`/dashboard/help/category/${cat.id}`} key={cat.id}>
                            <div className="bg-white p-6 rounded-3xl hover:shadow-lg transition-all cursor-pointer group border border-gray-100 h-full">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${cat.color} mb-4 group-hover:scale-110 transition-transform`}>
                                    <cat.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                                <p className="text-gray-500">{cat.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>
                    <div className="space-y-4">
                        {faqs.map((faq) => (
                            <Link href={`/dashboard/help/article/${faq.id}`} key={faq.id}>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group mb-2 last:mb-0">
                                    <span className="font-medium text-gray-900">{faq.title}</span>
                                    <FiChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
