export default function InventoryAlerts({ items }) {
    return (
        <div className="bg-white p-6 rounded-3xl">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Inventory Alerts</h3>
            <div className="flex flex-col gap-4">
                {items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="text-sm font-bold text-gray-700">{item.name}</span>
                        </div>
                        <span className="bg-black text-[#c3f53c] px-2 py-1 rounded-lg text-xs font-bold">{item.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
