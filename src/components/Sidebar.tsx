import { X, LayoutDashboard } from "lucide-react";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    return (
        <>
            {/* Overlay (Mobile only) */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={onClose}
                ></div>
            )}

            <aside
                className={`fixed z-50 top-0 left-0 h-full w-64 bg-gray-800 text-white p-4
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:block`}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">My App</h2>

                    {/* Close button (mobile only) */}
                    <X
                        className="cursor-pointer md:hidden"
                        onClick={onClose}
                    />
                </div>

                {/* Menu */}
                <ul className="space-y-2">
                    <li className="flex items-center gap-3 hover:bg-gray-700 p-2 rounded cursor-pointer">
                        <LayoutDashboard size={18} />
                        Dashboard
                    </li>
                </ul>
            </aside>
        </>
    );
};

export default Sidebar;
