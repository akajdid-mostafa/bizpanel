import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

export default function StatsCard({ stat }) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-transparent hover:border-gray-100 transition-all">
            <div className="flex justify-between items-start mb-2">
                <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                <div className={`p-2.5 rounded-xl ${stat.color}`}>
                    <stat.icon size={20} />
                </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{stat.value}</h3>
            <div className="flex items-center gap-2 text-xs font-medium">
                <span className={`flex items-center gap-1 ${stat.isPositive ? 'text-green-600' : 'text-red-500'}`}>
                    {stat.isPositive ? <FiArrowUp /> : <FiArrowDown />}
                    {stat.change}
                </span>
                <span className="text-gray-400">{stat.period}</span>
            </div>
        </div>
    );
}
