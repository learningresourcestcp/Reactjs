import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <a class="navbar-brand" href="#">
        Navbar
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNavAltMarkup"
        aria-controls="navbarNavAltMarkup"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav">
          <NavLink to={'/'} className={({isActive})=>isActive?"bg-primary text-light":"bg-none" +` nav-item nav-link list-style-none `} >
            Home 
          </NavLink>
          <NavLink to={'/about'} className={({isActive})=>isActive?"bg-primary text-light":"bg-none" +` nav-item nav-link active`}>
            About
          </NavLink>
          <NavLink to={'/service'} className={({isActive})=>isActive?"bg-primary text-light":"bg-none" +` nav-item nav-link active`} >
            Service
          </NavLink>
         
        </div>
      </div>
    </nav>
  );
}
