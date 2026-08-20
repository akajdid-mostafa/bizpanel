import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiFilter, FiCalendar, FiCheck } from 'react-icons/fi';

const FilterDateDropdown = ({ onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Last 30 Days');
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);

    const options = [
        { label: 'Today', value: 'today' },
        { label: 'Yesterday', value: 'yesterday' },
        { label: 'Last 7 Days', value: 'last_7_days' },
        { label: 'Last 30 Days', value: 'last_30_days' },
        { label: 'This Month', value: 'this_month' },
        { label: 'Last Month', value: 'last_month' },
        { label: 'Custom Range', value: 'custom' }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            const isClickInsideTrigger = triggerRef.current && triggerRef.current.contains(event.target);
            const isClickInsideDropdown = dropdownRef.current && dropdownRef.current.contains(event.target);

            if (!isClickInsideTrigger && !isClickInsideDropdown) {
                setIsOpen(false);
            }
        };

        const handleScroll = () => {
            if (isOpen) setIsOpen(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('scroll', handleScroll, true);
        window.addEventListener('resize', handleScroll);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('scroll', handleScroll, true);
            window.removeEventListener('resize', handleScroll);
        };
    }, [isOpen]);

    const toggle = () => {
        if (!isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + 8,
                left: rect.right - 240 // Width of dropdown
            });
        }
        setIsOpen(!isOpen);
    };

    const handleSelect = (option) => {
        setSelectedOption(option.label);
        if (onSelect) onSelect(option.value);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={triggerRef}>
            <button
                onClick={toggle}
                className={`flex items-center gap-2 bg-white px-5 py-3 rounded-xl font-bold text-gray-700 border border-transparent hover:bg-gray-50 transition-colors cursor-pointer ${isOpen ? 'bg-gray-50 border-gray-200' : ''}`}
            >
                <FiFilter size={20} />
                {selectedOption}
            </button>

            {isOpen && typeof document !== 'undefined' && createPortal(
                <div
                    ref={dropdownRef}
                    className="fixed z-50 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden w-60 animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        top: `${coords.top}px`,
                        left: `${coords.left}px`
                    }}
                >
                    <div className="p-2">
                        <div className="text-xs font-bold text-gray-400 px-3 py-2 uppercase tracking-wider">
                            Select Date Range
                        </div>
                        {options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => handleSelect(option)}
                                className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group"
                            >
                                <div className="flex items-center gap-3">
                                    <FiCalendar className={`text-gray-400 group-hover:text-[#c3f53c] transition-colors ${selectedOption === option.label ? 'text-[#c3f53c]' : ''}`} />
                                    <span className={`font-medium ${selectedOption === option.label ? 'text-gray-900' : ''}`}>
                                        {option.label}
                                    </span>
                                </div>
                                {selectedOption === option.label && (
                                    <FiCheck className="text-[#c3f53c]" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default FilterDateDropdown;
