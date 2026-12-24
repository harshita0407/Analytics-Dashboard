function StatCard({ title, value, change, icon }) {
    return (
        <div className="bg-white border border-[#DFEAE6] p-5 rounded-xl shadow-sm hover:shadow-md transition duration-300">

            <div className="flex justify-between items-center">

                <h3 className="text-[#82938F] text-sm font-medium">
                    {title}
                </h3>

                <span className="w-10 h-10 rounded-lg bg-[#E5F5EF] flex items-center justify-center text-xl">
                    {icon}
                </span>

            </div>

            <h2 className="text-2xl font-bold text-[#172D2B] mt-3">
                {value}
            </h2>

            <p className="text-[#16A875] text-sm mt-2 font-medium">
                {change}
            </p>

        </div>
    );
}

export default StatCard;
