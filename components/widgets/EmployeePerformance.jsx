export default function EmployeePerformance({ employees }) {
    return (
        <div className="bg-white p-6 rounded-3xl">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Employee performance</h3>
            <div className="flex flex-col gap-4">
                <div className="flex justify-between text-xs text-gray-400 font-medium px-2">
                    <span>Name</span>
                    <div className="flex gap-8">
                        <span>Refund</span>
                        <span>Sales</span>
                    </div>
                </div>
                {employees.map((emp, i) => (
                    <div key={i} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-xl transition-colors">
                        <div className="flex items-center gap-3">
                            <img src={emp.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                            <span className="text-sm font-bold text-gray-700">{emp.name}</span>
                        </div>
                        <div className="flex gap-8 text-sm font-medium">
                            <span className="text-gray-500 w-12 text-right">{emp.refund}</span>
                            <span className="text-gray-900 font-bold w-12 text-right">{emp.sales}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
