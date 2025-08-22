export default function Navbar({ onMenuClick }) {
    return (
      <header className="bg-white border-b p-4 flex justify-between items-center">
        {/* Hamburger menu for mobile */}
        <button
          className="md:hidden p-2 rounded hover:bg-gray-100"
          onClick={onMenuClick}
        >
          <i className="fas fa-bars text-gray-600"></i>
        </button>
  
        {/* Page title */}
        <h1 className="text-lg font-semibold">Dashboard</h1>
  
        {/* User menu icon */}
        <i className="fas fa-user-circle text-2xl text-gray-600"></i>
      </header>
    );
  }
  