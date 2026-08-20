import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import Dropdown from '../dropdowns/Dropdown';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function SalesPerformanceChart() {
    const [analyticsRange, setAnalyticsRange] = useState("This Week");
    const [activeTab, setActiveTab] = useState("Net income");

    const lineChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Order Analytics',
                data: [65, 78, 60, 85, 75, 90, 105],
                borderColor: '#8b5cf6',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.1)');
                    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
                    return gradient;
                },
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#8b5cf6',
                pointBorderWidth: 3,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointHoverBackgroundColor: '#ffffff',
                pointHoverBorderColor: '#8b5cf6',
                pointHoverBorderWidth: 3,
            },
        ],
    };

    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#fff',
                titleColor: '#111827',
                bodyColor: '#111827',
                borderColor: '#f3f4f6',
                borderWidth: 1,
                padding: 12,
                displayColors: false,
                titleFont: { size: 13, weight: 'bold', family: "'Inter', sans-serif" },
                bodyFont: { size: 13, family: "'Inter', sans-serif" },
                callbacks: {
                    label: function (context) {
                        return '$' + context.parsed.y;
                    }
                },
                shadowOffsetX: 0,
                shadowOffsetY: 4,
                shadowBlur: 10,
                shadowColor: 'rgba(0,0,0,0.1)'
            },
        },
        scales: {
            x: {
                grid: { display: false, drawBorder: false },
                ticks: { color: '#9ca3af', font: { size: 12, family: "'Inter', sans-serif" }, padding: 10 },
                border: { display: false }
            },
            y: {
                grid: { borderDash: [4, 4], color: '#f3f4f6', drawBorder: false },
                ticks: { color: '#9ca3af', font: { size: 12, family: "'Inter', sans-serif" }, callback: (value) => '$' + value, padding: 10 },
                min: 0,
                border: { display: false }
            },
        },
        interaction: {
            mode: 'index',
            intersect: false,
        },
    };

    return (
        <div className="bg-white p-6 rounded-3xl flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Sales Performance</h3>
                    <div className="flex gap-4">
                        {['Net income', 'Total sales', 'Total revenue'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex items-center gap-2 text-xs font-bold transition-colors ${activeTab === tab ? 'text-black' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <span className={`w-2 h-2 rounded-full ${activeTab === tab ? 'bg-[#c3f53c]' : 'bg-gray-300'}`}></span>
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
                <Dropdown
                    value={analyticsRange}
                    options={['This Week', 'Last Week', 'This Month', 'Last Month']}
                    onChange={setAnalyticsRange}
                />
            </div>
            <div className="flex-1 min-h-[300px]">
                <Line data={lineChartData} options={lineChartOptions} />
            </div>
        </div>
    );
}
