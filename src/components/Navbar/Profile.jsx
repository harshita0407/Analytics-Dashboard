import React from 'react'

const Profile = () => {
  return (
   <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-[#DDF5EB] flex items-center justify-center text-[#00534F] font-semibold">
                        H
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-[#172D2B] text-sm font-medium">
                            Admin
                        </p>

                        <p className="text-[#82938F] text-xs">
                            Administrator
                        </p>
                    </div>

                </div>
  )
}

export default Profile
