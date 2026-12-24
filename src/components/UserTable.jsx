import { useState } from 'react';
import { Users } from 'lucide-react';

const users = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', date: '12 Dec 2026', status: 'Active' },
    { id: 2, name: 'Priya Verma', email: 'priya@gmail.com', date: '10 Dec 2026', status: 'Active' },
    { id: 3, name: 'Aman Gupta', email: 'aman@gmail.com', date: '08 Dec 2026', status: 'Inactive' },
    { id: 4, name: 'Sneha Patel', email: 'sneha@gmail.com', date: '05 Dec 2026', status: 'Active' },
    { id: 5, name: 'Karan Singh', email: 'karan@gmail.com', date: '02 Dec 2026', status: 'Inactive' },
];

function UserTable() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            filter === 'All' || user.status === filter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div
            id="users"
            className="bg-white border border-[#DFEAE6] rounded-xl p-6 mt-8 shadow-sm"
        >

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                <h2 className="text-[#172D2B] text-lg font-semibold">
                    User Management
                </h2>

                <div className="flex flex-col sm:flex-row gap-3">

                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-[#F5FAF8] text-[#172D2B] placeholder:text-[#82938F] px-4 py-2 rounded-lg border border-[#DFEAE6] outline-none focus:border-[#16C784]"
                    />

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-[#F5FAF8] text-[#172D2B] px-4 py-2 rounded-lg border border-[#DFEAE6] outline-none focus:border-[#16C784]"
                    >
                        <option value="All">All Users</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead>
                        <tr className="text-[#82938F] text-sm border-b border-[#DFEAE6]">
                            <th className="py-4 font-medium">Name</th>
                            <th className="py-4 font-medium">Email</th>
                            <th className="py-4 font-medium">Registration Date</th>
                            <th className="py-4 font-medium">Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredUsers.map((user) => (

                            <tr
                                key={user.id}
                                className="text-[#536B65] text-sm border-b border-[#EDF3F0] hover:bg-[#F5FAF8] transition"
                            >
                                <td className="py-4 font-medium text-[#172D2B]">
                                    {user.name}
                                </td>

                                <td className="py-4">
                                    {user.email}
                                </td>

                                <td className="py-4">
                                    {user.date}
                                </td>

                                <td className="py-4">

                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                        user.status === 'Active'
                                            ? 'bg-[#E1F7EC] text-[#168653]'
                                            : 'bg-[#FDE8E7] text-[#D14343]'
                                    }`}>
                                        {user.status}
                                    </span>

                                </td>
                            </tr>

                        ))}

                        {filteredUsers.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-12">

                                    <div className="flex flex-col items-center gap-3">

                                        <Users size={35} className="text-[#A8BAB4]" />

                                        <h3 className="text-[#172D2B] font-medium">
                                            No users found
                                        </h3>

                                        <p className="text-[#82938F] text-sm">
                                            Try searching with a different name or email.
                                        </p>

                                    </div>

                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default UserTable;