import { useState } from 'react';
import { Bell } from 'lucide-react';

const Notification = () => {

    const [showNotifications, setShowNotifications] = useState(false);
  return (

    
   <div className="relative">

                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative text-[#00534F]  transition"
                    >
                        <Bell size={22} />

                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#16C784] rounded-full"></span>
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 top-10 w-72 bg-white border border-[#DFEAE6] rounded-xl shadow-xl z-50 p-4">

                            <h3 className="text-[#172D2B] font-semibold mb-4">
                                Notifications
                            </h3>

                            <div className="space-y-4">

                                <div className="border-b border-[#DFEAE6] pb-3">
                                    <p className="text-sm text-[#172D2B]">
                                        New user registered
                                    </p>
                                    <p className="text-xs text-[#82938F] mt-1">
                                        5 minutes ago
                                    </p>
                                </div>

                                <div className="border-b border-[#DFEAE6] pb-3">
                                    <p className="text-sm text-[#172D2B]">
                                        New order received
                                    </p>
                                    <p className="text-xs text-[#82938F] mt-1">
                                        20 minutes ago
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-[#172D2B]">
                                        Monthly report is ready
                                    </p>
                                    <p className="text-xs text-[#82938F] mt-1">
                                        1 hour ago
                                    </p>
                                </div>

                            </div>
                        </div>
                    )}

                </div>
  )
}

export default Notification
