import { useState } from 'react';
import { useRouter } from 'next/router';
import { FiTrash2, FiChevronRight, FiMinus, FiPlus } from 'react-icons/fi';
import PromoPopup from '../popup/PromoPopup';
import PaymentMethodPopup from '../popup/PaymentMethodPopup';

const TransactionDetail = () => {
    const router = useRouter();
    const [isPromoOpen, setIsPromoOpen] = useState(false);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [selectedPromo, setSelectedPromo] = useState({ id: 1, name: "Promo New User", discount: "10%" });
    const [selectedPayment, setSelectedPayment] = useState({ id: 'credit-card', name: "Credit Card" });

    return (
        <div className="bg-white p-6 rounded-3xl  h-auto flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Detail Transaction</h2>
                <button className="flex items-center gap-2 text-red-500 bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors cursor-pointer">
                    <FiTrash2 size={14} />
                    Reset Order
                </button>
            </div>

            {/* Order Items */}
            <div className="overflow-auto mb-6 pr-2 space-y-4">
                <OrderItem
                    image="https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=200&q=80"
                    title="Nike V2K Run New"
                    size="42"
                    color="Green"
                    price="182.72"
                    qty="01"
                    bgColor="bg-[#70bdf0]"
                />
                <OrderItem
                    image="https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=200&q=80"
                    title="Phantom and Baroque Brown"
                    size="42"
                    color="Brown"
                    price="187.92"
                    qty="01"
                    bgColor="bg-[#007bff]"
                />
            </div>

            {/* Promo Code */}
            <div className="mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                            %
                        </div>
                        <span className="font-bold text-gray-900 text-sm">{selectedPromo ? `${selectedPromo.name} (${selectedPromo.discount})` : 'Select Promo'}</span>
                    </div>
                    <button
                        onClick={() => setIsPromoOpen(true)}
                        className="bg-[#c3f53c] text-black text-xs font-bold px-3 py-2 rounded-lg hover:bg-[#b2e035] transition-colors cursor-pointer"
                    >
                        Change Promo
                    </button>
                </div>
            </div>

            {/* Payment Summary */}
            <div className="space-y-3 mb-6 border-b border-dashed border-gray-200 pb-6">
                <div className="flex justify-between text-gray-500">
                    <span>Sub-Total</span>
                    <span className="font-bold text-gray-900">$370.67</span>
                </div>
                <div className="flex justify-between text-gray-500">
                    <span>Tax (12%)</span>
                    <span className="font-bold text-gray-900">$44.48</span>
                </div>
                <div className="flex justify-between text-gray-500">
                    <span>Discount</span>
                    <span className="font-bold text-red-500">-$41.51</span>
                </div>
                <div className="flex justify-between text-lg font-bold mt-2 pt-4 border-t border-dashed border-gray-200 text-gray-900">
                    <span>Total Payment</span>
                    <span>$373.64</span>
                </div>
            </div>

            {/* Payment Method */}
            <div className="mb-6">
                <div
                    onClick={() => setIsPaymentOpen(true)}
                    className="p-4 border border-gray-200 rounded-2xl flex items-center justify-between cursor-pointer hover:border-[#c3f53c] transition-colors group"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full bg-red-500"></div>
                            <div className="w-8 h-8 rounded-full bg-orange-400"></div>
                        </div>
                        <span className="font-bold text-gray-900">{selectedPayment.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm group-hover:text-gray-600">
                        Change Method <FiChevronRight />
                    </div>
                </div>
            </div>

            {/* Pay Button */}
            {/* Pay Button */}
            <button
                onClick={() => router.push('/dashboard/checkout')}
                className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 transition-colors cursor-pointer flex justify-between px-6 items-center"
            >
                <span>Pay Now</span>
                <span>$373.64</span>
            </button>

            {/* Popups */}
            <PromoPopup
                isOpen={isPromoOpen}
                onClose={() => setIsPromoOpen(false)}
                selectedPromo={selectedPromo}
                onSelect={setSelectedPromo}
            />
            <PaymentMethodPopup
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                selectedMethod={selectedPayment}
                onSelect={setSelectedPayment}
            />
        </div>
    );
};

const OrderItem = ({ title, price, size, color, image, qty, bgColor }) => (
    <div className="bg-gray-50 p-3 rounded-2xl flex gap-3 relative group hover:bg-white transition-all border border-transparent hover:border-gray-100">
        <div className={`w-20 h-20 ${bgColor || 'bg-white'} rounded-xl flex items-center justify-center overflow-hidden shrink-0`}>
            <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-gray-900 mb-1 truncate">{title}</h4>
            <div className="text-xs text-gray-500 mb-3 flex gap-3">
                <span className="font-medium">Size {size}</span>
                <span className="flex items-center gap-1 font-medium"><div className={`w-2 h-2 rounded-full ${color === 'Green' ? 'bg-green-700' : 'bg-[#5D4037]'}`}></div> {color}</span>
            </div>
            <div className="flex justify-between items-end">
                <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1 border border-gray-100 ">
                    <button className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-xs hover:bg-gray-200 transition-colors cursor-pointer text-gray-600"><FiMinus size={10} /></button>
                    <span className="text-xs font-bold w-4 text-center text-gray-900">01</span>
                    <button className="w-5 h-5 rounded-full bg-[#c3f53c] flex items-center justify-center text-xs hover:bg-[#b2e032] transition-colors cursor-pointer text-black"><FiPlus size={10} /></button>
                </div>
                <span className="font-bold text-sm text-gray-900">${price}</span>
            </div>
        </div>
        <button className="absolute top-2 right-2 text-white bg-red-500 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all text-xs hover:bg-red-600 transform scale-90 group-hover:scale-100 cursor-pointer">
            <FiTrash2 />
        </button>
    </div>
);

export default TransactionDetail;
