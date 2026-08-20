import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiChevronDown, FiCheck } from 'react-icons/fi';

const SelectDropdown = ({ label, options, onSelect, icon: Icon }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);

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
                left: rect.left
            });
        }
        setIsOpen(!isOpen);
    };

    const handleSelect = (option) => {
        setSelectedOption(option);
        if (onSelect) onSelect(option.value);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={triggerRef}>
            <button
                onClick={toggle}
                className={`flex items-center gap-2 bg-white px-5 py-3 rounded-xl font-bold text-gray-700 border border-transparent hover:bg-gray-50 transition-colors cursor-pointer ${isOpen ? 'bg-gray-50 border-gray-200' : ''}`}
            >
                {Icon && <Icon size={20} />}
                {selectedOption ? selectedOption.label : label}
                <FiChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && typeof document !== 'undefined' && createPortal(
                <div
                    ref={dropdownRef}
                    className="fixed z-50 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden min-w-[200px] animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        top: `${coords.top}px`,
                        left: `${coords.left}px`
                    }}
                >
                    <div className="p-2">
                        <div className="text-xs font-bold text-gray-400 px-3 py-2 uppercase tracking-wider">
                            Select {label}
                        </div>
                        {options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => handleSelect(option)}
                                className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group"
                            >
                                <span className={`font-medium ${selectedOption?.value === option.value ? 'text-gray-900' : ''}`}>
                                    {option.label}
                                </span>
                                {selectedOption?.value === option.value && (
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

export default SelectDropdown;
