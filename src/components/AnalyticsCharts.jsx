import {
    ResponsiveContainer,
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts';

const chartData = {
    '7 days': {
        revenue: [
            { month: 'Mon', revenue: 5000 },
            { month: 'Tue', revenue: 7500 },
            { month: 'Wed', revenue: 6000 },
            { month: 'Thu', revenue: 9000 },
            { month: 'Fri', revenue: 11000 },
            { month: 'Sat', revenue: 8500 },
            { month: 'Sun', revenue: 12000 }
        ],

        orders: [
            { month: 'Mon', orders: 20 },
            { month: 'Tue', orders: 35 },
            { month: 'Wed', orders: 28 },
            { month: 'Thu', orders: 42 },
            { month: 'Fri', orders: 50 },
            { month: 'Sat', orders: 38 },
            { month: 'Sun', orders: 55 }
        ]
    },

    '30 days': {
        revenue: [
            { month: 'Week 1', revenue: 12000 },
            { month: 'Week 2', revenue: 18000 },
            { month: 'Week 3', revenue: 15000 },
            { month: 'Week 4', revenue: 25000 }
        ],

        orders: [
            { month: 'Week 1', orders: 120 },
            { month: 'Week 2', orders: 180 },
            { month: 'Week 3', orders: 150 },
            { month: 'Week 4', orders: 250 }
        ]
    },

    '90 days': {
        revenue: [
            { month: 'Month 1', revenue: 45000 },
            { month: 'Month 2', revenue: 62000 },
            { month: 'Month 3', revenue: 78000 }
        ],

        orders: [
            { month: 'Month 1', orders: 450 },
            { month: 'Month 2', orders: 620 },
            { month: 'Month 3', orders: 780 }
        ]
    }
};

function AnalyticsCharts({ dateRange }) {

    const revenueData = chartData[dateRange].revenue;
    const ordersData = chartData[dateRange].orders;

    return (
        <div id="analytics" className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

            {/* Revenue Chart */}

            <div className="bg-white border border-[#DFEAE6] rounded-xl p-6 shadow-sm">

                <h2 className="text-[#172D2B] text-lg font-semibold mb-6">
                    Revenue Overview
                </h2>

                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#E5EEE9"
                        />

                        <XAxis
                            dataKey="month"
                            stroke="#82938F"
                            tickLine={false}
                        />

                        <YAxis
                            stroke="#82938F"
                            tickLine={false}
                            axisLine={false}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #DFEAE6',
                                borderRadius: '10px',
                                color: '#172D2B',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                            }}
                            labelStyle={{ color: '#00534F' }}
                            itemStyle={{ color: '#16A875' }}
                            formatter={(value) => [
                                `₹${value.toLocaleString('en-IN')}`,
                                'Revenue'
                            ]}
                        />

                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#16C784"
                            strokeWidth={3}
                            dot={{
                                r: 4,
                                fill: '#16C784',
                                stroke: '#FFFFFF',
                                strokeWidth: 2
                            }}
                            activeDot={{ r: 6 }}
                        />

                    </LineChart>
                </ResponsiveContainer>

            </div>

            {/* Orders Chart */}

            <div className="bg-white border border-[#DFEAE6] rounded-xl p-6 shadow-sm">

                <h2 className="text-[#172D2B] text-lg font-semibold mb-6">
                    Orders Overview
                </h2>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ordersData}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#E5EEE9"
                        />

                        <XAxis
                            dataKey="month"
                            stroke="#82938F"
                            tickLine={false}
                        />

                        <YAxis
                            stroke="#82938F"
                            tickLine={false}
                            axisLine={false}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #DFEAE6',
                                borderRadius: '10px',
                                color: '#172D2B',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                            }}
                            labelStyle={{ color: '#00534F' }}
                            itemStyle={{ color: '#16A875' }}
                            formatter={(value) => [value, 'Orders']}
                        />

                        <Bar
                            dataKey="orders"
                            fill="#008F83"
                            radius={[6, 6, 0, 0]}
                        />

                    </BarChart>
                </ResponsiveContainer>

            </div>

        </div>
    );
}

export default AnalyticsCharts;