import { Doughnut } from 'react-chartjs-2';
import Dropdown from '../dropdowns/Dropdown';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

export default function PaymentMethodsChart() {
    const doughnutData = {
        labels: ['Cash', 'Card', 'Wallet'],
        datasets: [
            {
                data: [50, 30, 20],
                backgroundColor: ['#c3f53c', '#111827', '#e5e7eb'],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const doughnutOptions = {
        cutout: '70%',
        plugins: {
            legend: { display: false },
        },
    };

    return (
        <div className="bg-white p-6 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Payment Methods</h3>
                <Dropdown value="Daily" options={['Daily', 'Weekly', 'Monthly']} onChange={() => { }} />
            </div>
            <div className="relative h-48 w-48 mx-auto mb-6">
                <Doughnut data={doughnutData} options={doughnutOptions} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900">100.00</span>
                    <span className="text-xs text-gray-400">Total</span>
                </div>
            </div>
            <div className="flex justify-center gap-4 text-xs font-medium text-gray-500">
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#c3f53c]"></span> Cash (50)</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#111827]"></span> Card (30)</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#e5e7eb]"></span> Wallet (20)</div>
            </div>
        </div>
    );
}
