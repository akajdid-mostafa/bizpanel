import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiMoreHorizontal } from 'react-icons/fi';

const ActionDropdown = ({ options = ['View Details', 'Edit Order', 'Delete'], onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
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
            const dropdownHeight = 130; // Approximate height of dropdown
            const spaceBelow = window.innerHeight - rect.bottom;

            let topPosition;
            if (spaceBelow < dropdownHeight) {
                // Not enough space below, open upwards
                topPosition = rect.top - dropdownHeight - 8;
            } else {
                // Open downwards
                topPosition = rect.bottom + 8;
            }

            setCoords({
                top: topPosition,
                left: rect.right - 192 // w-48 is 192px
            });
        }
        setIsOpen(!isOpen);
    };

    return (
        <div className="relative" ref={triggerRef}>
            <button
                onClick={toggle}
                className={`text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer ${isOpen ? 'bg-gray-50 text-gray-600' : ''}`}
            >
                <FiMoreHorizontal size={20} />
            </button>

            {isOpen && typeof document !== 'undefined' && createPortal(
                <div
                    ref={dropdownRef}
                    className="fixed z-50 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden w-48 animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        top: `${coords.top}px`,
                        left: `${coords.left}px`
                    }}
                >
                    <div className="py-1">
                        {options.map((option) => (
                            <button
                                key={option}
                                onClick={() => {
                                    if (onSelect) onSelect(option);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer hover:text-black"
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default ActionDropdown;
