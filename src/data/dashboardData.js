import StatCard from '../components/StatCard';

function Dashboard() {
    return (
        <div className="p-8">

            <h2 className="text-xl font-semibold text-white mb-6">
                Overview
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Revenue"
                    value="₹2,45,000"
                    change="+12.5% from last month"
                    icon="💰"
                />

                <StatCard
                    title="Total Users"
                    value="1,250"
                    change="+8.2% from last month"
                    icon="👥"
                />

                <StatCard
                    title="Total Orders"
                    value="850"
                    change="+5.4% from last month"
                    icon="📦"
                />

                <StatCard
                    title="Growth Rate"
                    value="18.5%"
                    change="+3.2% from last month"
                    icon="📈"
                />

            </div>

        </div>
    );
}

export default Dashboard;