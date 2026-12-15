import { NavLink, Outlet } from "react-router";

function Layout() {
    return (
        <div>
            <header className="header">
                <h1>Ikodesha Management System</h1>
                <nav className ="menu">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/tenants">Tenants</NavLink>
                    <NavLink to="/rental-agents">Rental agents</NavLink>
                    <NavLink to="/property-types">Property Types</NavLink>
                    <NavLink to="/zones">Zones</NavLink>
                    <NavLink to="/rental-applications">Rental Applications</NavLink>
                </nav>
            </header>
            <main className="content">
                <Outlet />
            </main>
        </div>
    );
}
export default Layout;