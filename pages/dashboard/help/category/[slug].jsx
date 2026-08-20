import { useRouter } from 'next/router';
import Layout from '../../../../components/layout/Layout';
import Link from 'next/link';
import { FiChevronLeft, FiFileText, FiChevronRight } from 'react-icons/fi';

export default function CategoryDetail() {
    const router = useRouter();
    const { slug } = router.query;

    // Mock Data
    const categoryData = {
        'getting-started': {
            title: "Getting Started",
            description: "Learn the basics of using BizPanel.",
            articles: [
                { id: 'create-account', title: "How to create an account" },
                { id: 'first-order', title: "Placing your first order" },
                { id: 'dashboard-overview', title: "Dashboard overview" }
            ]
        },
        'account-profile': {
            title: "Account & Profile",
            description: "Manage your account settings.",
            articles: [
                { id: 'reset-password', title: "How do I reset my password?" },
                { id: 'update-email', title: "Updating your email address" },
                { id: 'two-factor', title: "Setting up 2FA" }
            ]
        },
        'billing-payments': {
            title: "Billing & Payments",
            description: "Understand your invoices and payments.",
            articles: [
                { id: 'payment-methods', title: "Accepted payment methods" },
                { id: 'find-invoices', title: "Where can I find my invoices?" },
                { id: 'refund-policy', title: "Refund policy" }
            ]
        },
        'shipping-delivery': {
            title: "Shipping & Delivery",
            description: "Track orders and shipping info.",
            articles: [
                { id: 'track-order', title: "How to track your order" },
                { id: 'shipping-rates', title: "Shipping rates and times" },
                { id: 'international', title: "International shipping" }
            ]
        }
    };

    const category = categoryData[slug] || { title: "Category Not Found", description: "", articles: [] };

    return (
        <Layout
            title={category.title}
            metaTitle={`${category.title} - Help Center`}
            metaDescription={category.description}
        >
            <div className="max-w-3xl mx-auto">
                <Link href="/dashboard/help" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors font-medium">
                    <FiChevronLeft /> Back to Help Center
                </Link>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <div className="mb-8 border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.title}</h1>
                        <p className="text-gray-500 text-lg">{category.description}</p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-900 mb-4">Articles in this category</h3>
                        {category.articles.map((article) => (
                            <Link href={`/dashboard/help/article/${article.id}`} key={article.id}>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group mb-2">
                                    <div className="flex items-center gap-3">
                                        <FiFileText className="text-gray-400" />
                                        <span className="font-medium text-gray-900">{article.title}</span>
                                    </div>
                                    <FiChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                                </div>
                            </Link>
                        ))}
                        {category.articles.length === 0 && (
                            <p className="text-gray-500 italic">No articles found in this category.</p>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
