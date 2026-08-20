import React from 'react';

const SummaryItem = ({ title, price, image, size, qty }) => (
    <div className="flex gap-3">
        <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden shrink-0">
            <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-gray-900 truncate">{title}</h4>
            <p className="text-xs text-gray-500">Size: {size} • Qty: {qty}</p>
            <p className="font-bold text-sm text-gray-900 mt-1">${price}</p>
        </div>
    </div>
);

export default SummaryItem;
