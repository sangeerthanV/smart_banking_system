import { Link, useLocation } from "react-router-dom";
import { Building2, Users, Shield } from "lucide-react";

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-sidebar border-b border-sidebar-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-sidebar-foreground" />
              <span className="text-xl font-bold text-sidebar-foreground">
                Bank Management System
              </span>
            </Link>

            <div className="flex space-x-1">
              <Link
                to="/customers"
                className={`px-4 py-2 rounded-md transition-colors flex items-center space-x-2 ${
                  isActive("/customers")
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`}
              >
                <Users className="h-4 w-4" />
                <span>Customers</span>
              </Link>
              <Link
                to="/guarantors"
                className={`px-4 py-2 rounded-md transition-colors flex items-center space-x-2 ${
                  isActive("/guarantors")
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`}
              >
                <Shield className="h-4 w-4" />
                <span>Guarantors</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
