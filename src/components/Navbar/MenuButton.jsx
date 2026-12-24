import { Menu } from 'lucide-react';

const MenuButton = ({onMenuClick}) => {
    
  return (
    <>
         
            <button
                onClick={onMenuClick}
                className="text-[#00534F] text-2xl transition"
            >
                <Menu size={26} />
            </button>
    </>
  )
}

export default MenuButton
