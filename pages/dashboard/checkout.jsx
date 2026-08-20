import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/layout/Layout';
import PaymentMethodPopup from '../../components/popup/PaymentMethodPopup';
import SuccessPaymentPopup from '../../components/popup/SuccessPaymentPopup';
import StepIndicator from '../../components/checkout/StepIndicator';
import InputGroup from '../../components/checkout/InputGroup';
import SummaryItem from '../../components/checkout/SummaryItem';
import { FiCreditCard, FiMapPin, FiTruck, FiCheckCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Checkout() {
    const router = useRouter();
    const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Review
    const [isProcessing, setIsProcessing] = useState(false);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState({ id: 'credit-card', name: "Credit Card" });

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        } else {
            router.back();
        }
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            handlePayment();
        }
    };

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccessOpen(true);
        }, 2000);
    };

    return (
        <Layout
            title="Checkout"
            metaTitle="Checkout - BizPanel"
            metaDescription="Complete your purchase."
        >
            <div className="flex flex-col lg:flex-row gap-8 h-full">
                {/* Left Side - Form Steps */}
                <div className="flex-1">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                    >
                        <FiChevronLeft /> Back
                    </button>

                    {/* Steps Indicator */}
                    <div className="flex items-center justify-between mb-8 px-4">
                        <StepIndicator step={1} currentStep={step} label="Address" icon={FiMapPin} />
                        <div className={`flex-1 h-1 mx-4 rounded-full ${step >= 2 ? 'bg-[#c3f53c]' : 'bg-gray-200'}`}></div>
                        <StepIndicator step={2} currentStep={step} label="Payment" icon={FiCreditCard} />
                        <div className={`flex-1 h-1 mx-4 rounded-full ${step >= 3 ? 'bg-[#c3f53c]' : 'bg-gray-200'}`}></div>
                        <StepIndicator step={3} currentStep={step} label="Review" icon={FiCheckCircle} />
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm">
                        {step === 1 && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-gray-900">Shipping Address</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputGroup label="First Name" placeholder="John" />
                                    <InputGroup label="Last Name" placeholder="Doe" />
                                    <InputGroup label="Email Address" placeholder="john@example.com" type="email" className="md:col-span-2" />
                                    <InputGroup label="Street Address" placeholder="123 Main St" className="md:col-span-2" />
                                    <InputGroup label="City" placeholder="New York" />
                                    <InputGroup label="Postal Code" placeholder="10001" />
                                    <InputGroup label="Phone Number" placeholder="+1 (555) 000-0000" className="md:col-span-2" />
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-gray-900">Payment Details</h3>
                                <div className="p-4 border border-[#c3f53c] bg-[#faffe5] rounded-xl flex items-center gap-4 mb-6 transition-all hover:shadow-sm">
                                    <div className="w-12 h-12 rounded-full bg-[#c3f53c] flex items-center justify-center text-black shrink-0">
                                        <FiCreditCard size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 text-lg">{selectedPayment.name}</p>
                                        <p className="text-sm text-gray-600">Mastercard ending in 4242</p>
                                    </div>
                                    <button
                                        onClick={() => setIsPaymentOpen(true)}
                                        className="ml-auto px-4 py-2 text-sm font-bold text-black border border-gray-200 bg-white rounded-lg hover:bg-gray-50 transition-all cursor-pointer shadow-sm hover:shadow"
                                    >
                                        Change
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <InputGroup label="Card Number" placeholder="0000 0000 0000 0000" icon={<FiCreditCard />} />
                                    <div className="grid grid-cols-2 gap-6">
                                        <InputGroup label="Expiry Date" placeholder="MM/YY" />
                                        <InputGroup label="CVC" placeholder="123" />
                                    </div>
                                    <InputGroup label="Cardholder Name" placeholder="John Doe" />
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-gray-900">Review Order</h3>
                                <div className="bg-gray-50 p-6 rounded-2xl space-y-4">
                                    <div className="flex justify-between items-start pb-4 border-b border-gray-200">
                                        <div>
                                            <p className="text-sm text-gray-500">Shipping to</p>
                                            <p className="font-bold text-gray-900">John Doe</p>
                                            <p className="text-gray-600 text-sm">123 Main St, New York, NY 10001</p>
                                        </div>
                                        <button onClick={() => setStep(1)} className="text-blue-600 text-sm font-bold hover:underline">Edit</button>
                                    </div>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm text-gray-500">Payment Method</p>
                                            <p className="font-bold text-gray-900">Credit Card</p>
                                            <p className="text-gray-600 text-sm">**** **** **** 4242</p>
                                        </div>
                                        <button onClick={() => setStep(2)} className="text-blue-600 text-sm font-bold hover:underline">Edit</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                            <button
                                onClick={handleNext}
                                disabled={isProcessing}
                                className={`
                                    px-8 py-4 cursor-pointer rounded-xl font-bold text-lg transition-all flex items-center gap-2
                                    ${isProcessing ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'}
                                `}
                            >
                                {isProcessing ? 'Processing...' : step === 3 ? 'Pay $373.64' : 'Continue'}
                                {!isProcessing && <FiChevronRight />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Side - Order Summary */}
                <div className="w-full lg:w-[380px] shrink-0">
                    <div className="bg-white p-6 rounded-3xl sticky top-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-6 max-h-[300px] overflow-auto pr-2">
                            <SummaryItem
                                title="Nike V2K Run New"
                                price="182.72"
                                image="https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=200&q=80"
                                size="42"
                                qty={1}
                            />
                            <SummaryItem
                                title="Phantom and Baroque Brown"
                                price="187.92"
                                image="https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=200&q=80"
                                size="42"
                                qty={1}
                            />
                        </div>

                        <div className="space-y-3 pt-6 border-t border-dashed border-gray-200">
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
                    </div>
                </div>
            </div>

            <PaymentMethodPopup
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                selectedMethod={selectedPayment}
                onSelect={setSelectedPayment}
            />
            <SuccessPaymentPopup
                isOpen={isSuccessOpen}
                onClose={() => setIsSuccessOpen(false)}
            />
        </Layout >
    );
}


