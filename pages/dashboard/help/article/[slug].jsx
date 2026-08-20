import { useRouter } from 'next/router';
import Layout from '../../../../components/layout/Layout';
import Link from 'next/link';
import { FiChevronLeft, FiThumbsUp, FiThumbsDown } from 'react-icons/fi';

export default function ArticleDetail() {
    const router = useRouter();
    const { slug } = router.query;

    // Mock Data - In a real app, fetch this based on slug
    const article = {
        title: slug ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Loading...",
        content: `
            <p class="mb-4 text-gray-600 leading-relaxed">
                This is a placeholder content for the article <strong>"${slug}"</strong>. In a real application, this content would be fetched from a CMS or database.
            </p>
            <h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Step 1: Getting Started</h3>
            <p class="mb-4 text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Step 2: Configuration</h3>
            <p class="mb-4 text-gray-600 leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <ul class="list-disc pl-5 mb-4 text-gray-600 space-y-2">
                <li>Check your settings page.</li>
                <li>Verify your email address.</li>
                <li>Contact support if issues persist.</li>
            </ul>
        `,
        lastUpdated: "2 days ago"
    };

    return (
        <Layout
            title="Article"
            metaTitle={`${article.title} - Help Center`}
            metaDescription={`Read about ${article.title}`}
        >
            <div className="max-w-3xl mx-auto">
                <Link href="/dashboard/help" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors font-medium">
                    <FiChevronLeft /> Back to Help Center
                </Link>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{article.title}</h1>
                    <p className="text-sm text-gray-400 mb-8">Last updated: {article.lastUpdated}</p>

                    <div
                        className="prose prose-lg max-w-none text-gray-600"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    <div className="mt-12 pt-8 border-t border-gray-100">
                        <p className="text-center font-bold text-gray-900 mb-4">Was this article helpful?</p>
                        <div className="flex justify-center gap-4">
                            <button className="flex items-center gap-2 px-6 py-2 rounded-xl border border-gray-200 hover:bg-green-50 hover:border-green-200 hover:text-green-600 transition-all font-medium text-gray-600 cursor-pointer">
                                <FiThumbsUp /> Yes
                            </button>
                            <button className="flex items-center gap-2 px-6 py-2 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-all font-medium text-gray-600 cursor-pointer">
                                <FiThumbsDown /> No
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
