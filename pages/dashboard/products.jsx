import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import ProductCard from '../../components/cards/ProductCard';
import FilterButton from '../../components/dropdowns/FilterButton';
import { FiPlus } from 'react-icons/fi';
import CreateProductDrawer from '../../components/drawers/CreateProductDrawer';
import EditProductModal from '../../components/modals/EditProductModal';
import DeleteProductModal from '../../components/modals/DeleteProductModal';

export default function Products() {
    const [isCreateProductOpen, setIsCreateProductOpen] = useState(false);
    const [activeModal, setActiveModal] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleAction = (action, product) => {
        setSelectedProduct(product);
        setActiveModal(action);
    };

    const products = [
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
    ];

    return (
        <Layout
            title="Products"
            metaTitle="Products - BizPanel"
            metaDescription="Manage your inventory and products."
        >
            <div className="flex flex-col h-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Products Inventory</h2>
                        <p className="text-gray-500">Manage your products and stock levels here.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateProductOpen(true)}
                        className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                        <FiPlus size={20} />
                        Add New Product
                    </button>
                </div>

                {/* Filters */}
                <div className="overflow-auto scrollbar-hide w-full mb-6">
                    <div className="flex gap-3 min-w-max">
                        <FilterButton label="All Product" count="320" active />
                        <FilterButton label="Shoes" count="182" />
                        <FilterButton label="Clothing" count="78" />
                        <FilterButton label="Accessories" count="45" />
                        <FilterButton label="Electronics" count="15" />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} onAction={handleAction} showAction={true} />
                    ))}
                    {products.map(product => (
                        <ProductCard key={`dup-${product.id}`} {...product} onAction={handleAction} showAction={true} />
                    ))}
                </div>
            </div>

            <CreateProductDrawer
                isOpen={isCreateProductOpen}
                onClose={() => setIsCreateProductOpen(false)}
            />

            <EditProductModal
                isOpen={activeModal === 'Edit'}
                onClose={() => setActiveModal(null)}
                product={selectedProduct}
            />

            <DeleteProductModal
                isOpen={activeModal === 'Delete'}
                onClose={() => setActiveModal(null)}
                product={selectedProduct}
            />
        </Layout>
    );
}
