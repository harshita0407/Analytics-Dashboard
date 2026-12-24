import ActivityTable from '../components/ActivityTable';
import AnalyticsCharts from '../components/AnalyticsCharts';
import Settings from '../components/Settings';
import StatCard from '../components/StatCard';
import UserTable from '../components/UserTable';
import { useState } from 'react';
import {
    IndianRupee,
    Users,
    ShoppingBag,
    TrendingUp
} from 'lucide-react';

function Dashboard() {

    const [dateRange, setDateRange] = useState('30 days');

    const statsData = {
        '7 days': {
            revenue: '₹65,000',
            users: '320',
            orders: '180',
            growth: '5.8%',
            revenueChange: '+4.5% from last week',
            usersChange: '+3.2% from last week',
            ordersChange: '+6.1% from last week',
            growthChange: '+1.5% from last week'
        },

        '30 days': {
            revenue: '₹2,45,000',
            users: '1,250',
            orders: '850',
            growth: '18.5%',
            revenueChange: '+12.5% from last month',
            usersChange: '+8.2% from last month',
            ordersChange: '+5.4% from last month',
            growthChange: '+3.2% from last month'
        },

        '90 days': {
            revenue: '₹7,80,000',
            users: '3,600',
            orders: '2,450',
            growth: '25.8%',
            revenueChange: '+20.5% from previous period',
            usersChange: '+15.2% from previous period',
            ordersChange: '+12.4% from previous period',
            growthChange: '+6.8% from previous period'
        }
    };

    const currentStats = statsData[dateRange];

    return (

        <div id="overview" className="p-4 sm:p-6 lg:p-8">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-xl font-semibold">
                    Overview
                </h2>

                <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="bg-white text-[#172D2B] border border-[#DFEAE6] rounded-lg px-4 py-2 outline-none focus:border-[#16C784]"
                >
                    <option value="7 days">Last 7 days</option>
                    <option value="30 days">Last 30 days</option>
                    <option value="90 days">Last 90 days</option>
                </select>

            </div>

            <p className="text-[#c9c9c9] text-sm mb-4">
                Showing data for the last {dateRange}.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Revenue"
                    value={currentStats.revenue}
                    change={currentStats.revenueChange}
                    icon = {<IndianRupee/>}
                />

                <StatCard
                    title="Total Users"
                    value={currentStats.users}
                    change={currentStats.usersChange}
                    icon={<Users/>}
                />

                <StatCard
                    title="Total Orders"
                    value={currentStats.orders}
                    change={currentStats.ordersChange}
                     icon={<ShoppingBag/>}
                />

                <StatCard
                    title="Growth Rate"
                    value={currentStats.growth}
                    change={currentStats.growthChange}
                    icon={<TrendingUp/>}
                />

            </div>

            <AnalyticsCharts dateRange={dateRange} />

            <ActivityTable />

            <UserTable />

            <Settings />

        </div>
    );
}

export default Dashboard;