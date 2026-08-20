import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import ProductCard from '../../components/cards/ProductCard';
import TransactionDetail from '../../components/modals/TransactionDetail';
import FilterButton from '../../components/dropdowns/FilterButton';

export default function CreateTransaction() {
    const [products, setProducts] = useState([
        {
            id: 1,
            title: "Nike Waffle Debut",
            description: "Retro gets modernized in the Nike Waffle Debut. Remember that smooth",
            price: "80.00",
            stock: "218",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            title: "Nike Tech",
            description: "Crafted with stretchy, breathable material, the Nike Tech Woven Jacket",
            price: "130.83",
            stock: "198",
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            title: "Nike V2K Run New",
            description: "The Nike Elite Crew Basketball Socks offer a supportive fit and feel",
            price: "16.50",
            stock: "123",
            image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 4,
            title: "Nike P-6000",
            description: "The Nike P-6000 draws on the 2006 Nike Air Pegasus, bringing of iconic",
            price: "115.28",
            stock: "121",
            image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 5,
            title: "Nike Zoom Vomero Roam",
            description: "Designed for city conditions, this winterized version",
            price: "187.43",
            stock: "119",
            image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 6,
            title: "Men's Fleece Cargo Pants",
            description: "Clean meets casual with these brushed fleece cargo pants.",
            price: "65.42",
            stock: "192",
            image: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=800&q=80"
        }
    ]);

    const handleAction = (action, product) => {
        if (action === 'Delete') {
            setProducts(products.filter(p => p.id !== product.id));
        } else if (action === 'Edit') {
            console.log('Edit product:', product);
            // Implement edit logic here, e.g., open a modal
        }
    };

    return (
        <Layout
            title="Create Transaction"
            metaTitle="Create Transaction - BizPanel"
            metaDescription="Create a new transaction and browse products."
        >

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Side - Product List */}
                <div className="flex-1 flex flex-col">
                    {/* Filters */}
                    <div className="overflow-auto scrollbar-hide w-full mb-6">
                        <div className="flex gap-3 sm:w-full w-[639px]">
                            <FilterButton label="All Product" count="320" active />
                            <FilterButton label="Shoes" count="182" />
                            <FilterButton label="Clothing" count="78" />
                            <FilterButton label="Others Product" count="60" />
                        </div>

                    </div>

                    {/* Grid */}
                    <div className="grid min-[480px]:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 pb-4">
                        {products.map(product => (
                            <ProductCard key={product.id} {...product} onAction={handleAction} />
                        ))}
                    </div>
                </div>

                {/* Right Side - Transaction Detail */}
                <div className="w-full lg:w-[400px] shrink-0">
                    <TransactionDetail />
                </div>
            </div>
        </Layout>
    );
}
