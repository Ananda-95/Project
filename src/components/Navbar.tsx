import { Menu } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../auth/authSlice";
import type { RootState } from "../app/store";

interface NavbarProps {
    onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <header className="bg-white shadow px-4 md:px-6 py-3 flex justify-between items-center">
            {/* Left */}
            <div className="flex items-center gap-3">
                <Menu
                    className="cursor-pointer md:hidden"
                    onClick={onMenuClick}
                />
                <h1 className="text-lg font-semibold">Dashboard</h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 md:gap-4">
                <span className="text-gray-600 text-sm md:text-base">
                    Hi, {user}
                </span>

                <button
                    onClick={() => dispatch(logout())}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 md:px-4 py-1 rounded text-sm md:text-base"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Navbar;
