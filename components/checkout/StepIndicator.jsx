import React from 'react';

const StepIndicator = ({ step, currentStep, label, icon: Icon }) => (
    <div className="flex flex-col items-center gap-2">
        <div className={`
            w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
            ${currentStep >= step ? 'bg-black text-[#c3f53c]' : 'bg-gray-100 text-gray-400'}
        `}>
            <Icon size={20} />
        </div>
        <span className={`text-xs font-bold ${currentStep >= step ? 'text-black' : 'text-gray-400'}`}>
            {label}
        </span>
    </div>
);

export default StepIndicator;
