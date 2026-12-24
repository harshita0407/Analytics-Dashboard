import Profile from './Profile';
import Notification from './Notification';
import SerachBar from './SerachBar';
import MenuButton from './MenuButton';

function Navbar(props) {

   

    return (
        <header className="w-full bg-white border-b border-[#DFEAE6] px-4 sm:px-8 py-5 flex items-center justify-between gap-4">

            {/* Menu Button */}
            
             <div className='flex gap-10'>

                <MenuButton onMenuClick={props.onMenuClick}/>
              
              {/* Page Title */}

                <h1 className="text-2xl font-semibold text-[#172D2B]">
                    Dashboard
                </h1>

        </div>

            {/* Right Side */}

            <div className="flex items-center gap-5 sm:gap-10">

            <SerachBar/>

                {/* Notification */}
                
                <Notification/>

                {/* Profile */}

               <Profile/>

            </div>

        </header>
    );
}

export default Navbar;