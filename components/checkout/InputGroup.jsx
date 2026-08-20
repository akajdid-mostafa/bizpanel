import React from 'react';

const InputGroup = ({ label, placeholder, type = "text", className, icon }) => (
    <div className={`flex flex-col gap-2 ${className}`}>
        <label className="text-sm font-bold text-gray-700">{label}</label>
        <div className="relative">
            <input
                type={type}
                placeholder={placeholder}
                className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl px-4 py-3 outline-none transition-all text-gray-900 placeholder-gray-400"
            />
            {icon && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {icon}
                </div>
            )}
        </div>
    </div>
);

export default InputGroup;
