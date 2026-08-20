import Layout from '../../components/layout/Layout';
import { FiDollarSign, FiShoppingBag, FiCreditCard, FiActivity } from 'react-icons/fi';
import { useState } from 'react';
import CreateOrderDrawer from '../../components/drawers/CreateOrderDrawer';
import StatsCard from '../../components/cards/StatsCard';
import SalesPerformanceChart from '../../components/charts/SalesPerformanceChart';
import PaymentMethodsChart from '../../components/charts/PaymentMethodsChart';
import OrderListTable from '../../components/tables/OrderListTable';
import InventoryAlerts from '../../components/widgets/InventoryAlerts';
import EmployeePerformance from '../../components/widgets/EmployeePerformance';
import ViewOrderModal from '../../components/modals/ViewOrderModal';
import EditOrderModal from '../../components/modals/EditOrderModal';
import DeleteOrderModal from '../../components/modals/DeleteOrderModal';

export default function Dashboard() {
  const [isCreateOrderOpen, setIsCreateOrderOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleAction = (action, order) => {
    setSelectedOrder(order);
    setActiveModal(action);
  };

  const stats = [
    { title: "Gross Revenue", value: "$2,427", change: "+5.54%", isPositive: true, period: "From last month", icon: FiDollarSign, color: "bg-purple-100 text-purple-600" },
    { title: "Avg. Order Value", value: "$2,27.28", change: "+5.54%", isPositive: true, period: "From last month", icon: FiCreditCard, color: "bg-blue-100 text-blue-600" },
    { title: "Total Orders", value: "2,427", change: "-1.20%", isPositive: false, period: "From last month", icon: FiShoppingBag, color: "bg-orange-100 text-orange-600" },
    { title: "Lifetime Value", value: "$2,427", change: "+5.54%", isPositive: true, period: "From last month", icon: FiActivity, color: "bg-green-100 text-green-600" },
  ];

  const orders = [
    { id: "706682356556", date: "24 May, 2023", product: "Nike Waffle Debut", qty: "2", amount: "$ 160.00", status: "On Delivery", avatar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80" },
    { id: "706682356555", date: "1 Feb, 2023", product: "Nike Tech", qty: "1", amount: "$ 130.83", status: "Pending", avatar: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=100&q=80" },
    { id: "706682356554", date: "22 Oct, 2023", product: "Nike V2K Run New", qty: "3", amount: "$ 49.50", status: "Removed", avatar: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=100&q=80" },
    { id: "706682356553", date: "8 Sep, 2023", product: "Nike P-6000", qty: "1", amount: "$ 115.28", status: "On Delivery", avatar: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=100&q=80" },
    { id: "706682356552", date: "15 Aug, 2023", product: "Nike Air Max 97", qty: "1", amount: "$ 170.00", status: "Pending", avatar: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=100&q=80" },
    { id: "706682356551", date: "30 Jul, 2023", product: "Nike Dunk Low", qty: "2", amount: "$ 220.00", status: "On Delivery", avatar: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=100&q=80" },
    { id: "706682356550", date: "12 Jun, 2023", product: "Nike Zoom Vomero", qty: "1", amount: "$ 145.00", status: "Removed", avatar: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=100&q=80" },
  ];

  const inventoryAlerts = [
    { name: "Nike Waffle Debut", count: 10, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80" },
    { name: "Nike Tech", count: 5, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=100&q=80" },
    { name: "Nike V2K Run", count: 7, image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=100&q=80" },
  ];

  const employeePerformance = [
    { name: "John D.", sales: "$1,200", refund: "$1,20", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" },
    { name: "Sarah M.", sales: "$2,400", refund: "$0", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
    { name: "Mike R.", sales: "$850", refund: "$50", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Delivery': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-orange-100 text-orange-700';
      case 'Removed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Layout
      title="Dashboard"
      metaTitle="Dashboard - BizPanel"
      metaDescription="BizPanel Dashboard Overview"
    >
      <div className="flex flex-col gap-8">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Store Overview</h2>
            <p className="text-gray-500">Monitor your store's performance and sales.</p>
          </div>
          <button
            onClick={() => setIsCreateOrderOpen(true)}
            className="bg-[#c3f53c] text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-[#b2e032] transition-colors cursor-pointer shadow-sm hover:shadow-md"
          >
            Create Order
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} stat={stat} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column (Charts & Tables) */}
          <div className="lg:col-span-2 flex flex-col gap-8">

            {/* Sales Performance Chart */}
            <SalesPerformanceChart />

            {/* Order List Table */}
            <OrderListTable orders={orders} onAction={handleAction} />

          </div>

          {/* Right Column (Sidebar Widgets) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">

            {/* Payment Methods */}
            <PaymentMethodsChart />

            {/* Inventory Alerts */}
            <InventoryAlerts items={inventoryAlerts} />

            {/* Employee Performance */}
            <EmployeePerformance employees={employeePerformance} />

          </div>

        </div>

      </div>
      <CreateOrderDrawer isOpen={isCreateOrderOpen} onClose={() => setIsCreateOrderOpen(false)} />

      <ViewOrderModal
        isOpen={activeModal === 'View Details'}
        onClose={() => setActiveModal(null)}
        order={selectedOrder}
        getStatusColor={getStatusColor}
      />

      <EditOrderModal
        isOpen={activeModal === 'Edit Order'}
        onClose={() => setActiveModal(null)}
        order={selectedOrder}
      />

      <DeleteOrderModal
        isOpen={activeModal === 'Delete'}
        onClose={() => setActiveModal(null)}
        order={selectedOrder}
      />
    </Layout>
  );
}
