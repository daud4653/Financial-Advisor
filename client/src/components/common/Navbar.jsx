import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  
  // Don't show navbar on login page
  if (location.pathname === '/login' || location.pathname === '/') {
    return null
  }

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <span className="text-xl font-bold text-gray-800">AI Financial Analyst</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/upload" 
                  className="text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  Upload
                </Link>
                <Link 
                  to="/insights" 
                  className="text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  Insights
                </Link>
                <span className="text-gray-700 font-medium">
                  {user.name}
                </span>
                <button 
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
