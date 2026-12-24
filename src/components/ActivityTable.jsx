const transactions = [
{
id: 1,
customer: 'Rahul Sharma',
product: 'Wireless Headphones',
date: '18 Dec 2026',
amount: '₹2,499',
status: 'Completed'
},
{
id: 2,
customer: 'Priya Verma',
product: 'Smart Watch',
date: '17 Dec 2026',
amount: '₹4,999',
status: 'Pending'
},
{
id: 3,
customer: 'Aman Gupta',
product: 'Bluetooth Speaker',
date: '16 Dec 2026',
amount: '₹1,899',
status: 'Completed'
},
{
id: 4,
customer: 'Sneha Patel',
product: 'Keyboard',
date: '15 Dec 2026',
amount: '₹1,299',
status: 'Cancelled'
},
{
id: 5,
customer: 'Karan Singh',
product: 'Gaming Mouse',
date: '14 Dec 2026',
amount: '₹999',
status: 'Completed'
}
];

function ActivityTable() {
return (
<div          id="transactions"          className="bg-white border border-[#DFEAE6] rounded-xl p-6 mt-8 shadow-sm"      >


        <h2 className="text-[#172D2B] text-lg font-semibold mb-6">
            Recent Transactions
        </h2>

        <div className="overflow-x-auto">

            <table className="w-full text-left">

                <thead>
                    <tr className="text-[#82938F] text-sm border-b border-[#DFEAE6]">
                        <th className="py-4 font-medium">Customer</th>
                        <th className="py-4 font-medium">Product</th>
                        <th className="py-4 font-medium">Date</th>
                        <th className="py-4 font-medium">Amount</th>
                        <th className="py-4 font-medium">Status</th>
                    </tr>
                </thead>

                <tbody>

                    {transactions.map((item) => (

                        <tr
                            key={item.id}
                            className="text-[#536B65] text-sm border-b border-[#EDF3F0] hover:bg-[#F5FAF8] transition"
                        >

                            <td className="py-4 font-medium text-[#172D2B]">
                                {item.customer}
                            </td>

                            <td className="py-4">
                                {item.product}
                            </td>

                            <td className="py-4">
                                {item.date}
                            </td>

                            <td className="py-4 font-semibold text-[#172D2B]">
                                {item.amount}
                            </td>

                            <td className="py-4">

                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    item.status === 'Completed'
                                        ? 'bg-[#E1F7EC] text-[#168653]'
                                        : item.status === 'Pending'
                                        ? 'bg-[#FFF5D9] text-[#B7791F]'
                                        : 'bg-[#FDE8E7] text-[#D14343]'
                                }`}>
                                    {item.status}
                                </span>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    </div>
);


}

export default ActivityTable;
