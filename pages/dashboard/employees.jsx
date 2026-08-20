import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiPlus, FiSearch, FiBriefcase, FiMoreVertical, FiMail, FiPhone } from 'react-icons/fi';
import ActionDropdown from '../../components/dropdowns/ActionDropdown';
import SelectDropdown from '../../components/dropdowns/SelectDropdown';
import CreateEmployeeDrawer from '../../components/drawers/CreateEmployeeDrawer';
import EmployeeDetailModal from '../../components/modals/EmployeeDetailModal';
import EditEmployeeModal from '../../components/modals/EditEmployeeModal';
import DeleteEmployeeModal from '../../components/modals/DeleteEmployeeModal';

export default function Employees() {
    const [employees, setEmployees] = useState([
        { id: 1, name: "Liam Johnson", role: "Senior Developer", department: "Engineering", status: "Active", email: "liam.j@bizpanel.com", phone: "+1 234 567 890", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
        { id: 2, name: "Emma Watson", role: "Product Designer", department: "Design", status: "Active", email: "emma.w@bizpanel.com", phone: "+1 987 654 321", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
        { id: 3, name: "Noah Williams", role: "Marketing Manager", department: "Marketing", status: "On Leave", email: "noah.w@bizpanel.com", phone: "+1 555 123 456", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" },
        { id: 4, name: "Olivia Brown", role: "HR Specialist", department: "Human Resources", status: "Active", email: "olivia.b@bizpanel.com", phone: "+1 444 555 666", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" },
        { id: 5, name: "James Davis", role: "Sales Executive", department: "Sales", status: "Inactive", email: "james.d@bizpanel.com", phone: "+1 777 888 999", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" },
    ]);

    const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const handleAction = (action, employee) => {
        setSelectedEmployee(employee);
        if (action === 'View Profile') {
            setIsDetailModalOpen(true);
        } else if (action === 'Edit Details') {
            setIsEditModalOpen(true);
        } else if (action === 'Deactivate') {
            setIsDeleteModalOpen(true);
        }
    };

    const handleViewDetail = (employee) => {
        setSelectedEmployee(employee);
        setIsDetailModalOpen(true);
    };

    return (
        <Layout
            title="Employees"
            metaTitle="Employees - BizPanel"
            metaDescription="Manage your team and employees."
        >
            <div className="flex flex-col h-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Employee Management</h2>
                        <p className="text-gray-500">Manage your team members and their roles.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateDrawerOpen(true)}
                        className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                        <FiPlus size={20} />
                        Add Employee
                    </button>
                </div>

                {/* Search and Filters */}
                <div className="flex flex-col xl:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search employees..."
                            className="w-full bg-white pl-12 pr-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-400"
                        />
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <SelectDropdown
                            label="Department"
                            options={[
                                { label: 'All Departments', value: 'all' },
                                { label: 'Engineering', value: 'engineering' },
                                { label: 'Design', value: 'design' },
                                { label: 'Marketing', value: 'marketing' },
                                { label: 'Sales', value: 'sales' },
                                { label: 'HR', value: 'hr' }
                            ]}
                        />
                        <SelectDropdown
                            label="Status"
                            options={[
                                { label: 'All Status', value: 'all' },
                                { label: 'Active', value: 'active' },
                                { label: 'On Leave', value: 'on_leave' },
                                { label: 'Inactive', value: 'inactive' }
                            ]}
                        />
                    </div>
                </div>

                {/* Employees Grid/List */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {employees.map((employee) => (
                        <div key={employee.id} className="bg-white p-6 rounded-3xl border border-transparent hover:border-gray-200 transition-all group relative">
                            <div className="absolute top-6 right-6 z-10">
                                <ActionDropdown
                                    options={['View Profile', 'Edit Details', 'Deactivate']}
                                    onSelect={(action) => handleAction(action, employee)}
                                />
                            </div>

                            <div className="flex flex-col items-center text-center mb-6">
                                <div className="w-24 h-24 rounded-full p-1 border-2 border-dashed border-gray-200 mb-4 group-hover:border-[#c3f53c] transition-colors">
                                    <img src={employee.avatar} alt={employee.name} className="w-full h-full rounded-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{employee.name}</h3>
                                <p className="text-gray-500 font-medium">{employee.role}</p>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                    <div className="flex items-center gap-3 text-sm text-gray-600">
                                        <FiBriefcase className="text-gray-400" />
                                        <span>Department</span>
                                    </div>
                                    <span className="font-bold text-gray-900 text-sm">{employee.department}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                    <div className="flex items-center gap-3 text-sm text-gray-600">
                                        <FiMail className="text-gray-400" />
                                        <span>Email</span>
                                    </div>
                                    <span className="font-bold text-gray-900 text-sm truncate max-w-[120px]">{employee.email}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${employee.status === 'Active' ? 'bg-green-100 text-green-700' :
                                        employee.status === 'On Leave' ? 'bg-orange-100 text-orange-700' :
                                            'bg-gray-100 text-gray-600'
                                    }`}>
                                    {employee.status}
                                </span>
                                <button
                                    onClick={() => handleViewDetail(employee)}
                                    className="text-sm font-bold text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <CreateEmployeeDrawer
                isOpen={isCreateDrawerOpen}
                onClose={() => setIsCreateDrawerOpen(false)}
            />

            <EmployeeDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                employee={selectedEmployee}
            />

            <EditEmployeeModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                employee={selectedEmployee}
            />

            <DeleteEmployeeModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                employee={selectedEmployee}
            />
        </Layout>
    );
}
