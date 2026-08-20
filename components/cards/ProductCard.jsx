import { FiPlus } from 'react-icons/fi';
import ActionDropdown from '../dropdowns/ActionDropdown';

const ProductCard = ({ id, title, price, stock, image, description, onAction, showAction = false }) => {
  return (
    <div className="bg-white p-4 rounded-3xl border border-gray-100 transition-all duration-300 group relative">
      <div className="bg-[#f5f5f5] rounded-2xl h-48 mb-4 relative overflow-hidden flex items-center justify-center">
        <span className="absolute top-3 left-3 bg-[#1a1a1a] text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">{stock} Stock</span>

        {showAction && (
          <div className="absolute top-3 right-3 z-10">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm">
              <ActionDropdown
                options={['Edit', 'Delete']}
                onSelect={(action) => onAction(action, { id, title, price, stock, image, description })}
              />
            </div>
          </div>
        )}

        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <h3 className="font-bold text-gray-900 mb-1 text-lg">{title}</h3>
      <p className="text-xs text-gray-500 mb-4 line-clamp-2 h-8">{description}</p>
      <div className="font-bold text-gray-900 mb-4 text-xl">${price}</div>

      <button className="w-full py-3 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-gray-900 hover:bg-[#1a1a1a] hover:text-white hover:border-[#1a1a1a] transition-colors cursor-pointer">
        <FiPlus /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
