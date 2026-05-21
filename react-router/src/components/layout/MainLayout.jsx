import { NavLink, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      {/* HEADER */}
      <header>
        <nav className="nav">

          <NavLink to="/">Home</NavLink>

          <NavLink to="/about">About</NavLink>

          <NavLink to="/contact">Contact</NavLink>

        </nav>
      </header>

      {/* PAGE CONTENT */}
      <main>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer>
        <h3>Footer</h3>
      </footer>
    </>
  );
}

export default MainLayout;