const FilterButton = ({ label, count, active }) => (
    <div className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${active ? 'bg-[#c3f53c] text-black' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}>
        {label}
        <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${active ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>{count}</span>
    </div>
);

export default FilterButton;
