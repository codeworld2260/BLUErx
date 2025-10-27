import "bootstrap/dist/css/bootstrap.min.css";
import { SiBigbluebutton } from "react-icons/si";
import { NavLink } from "react-router-dom";
import './Header.css'
import './searcher.css'
import './logo.css'


export const Header = () => {
 

  return (
    
      <nav className="navbar bg-body-tertiary w-500 mx-0">
        <div className="container-fluid ">
         
<button type="button" className="btnr">
  <strong><SiBigbluebutton /> BLUE</strong>
  <div id="container-stars">
    <div id="stars"></div>
  </div>

  <div id="glow">
    <div className="circle"></div>
    <div className="circle"></div>
  </div>
</button>


          <ul className="nav justify-content-end">
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to="/">
                About
              </NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to="/contact">
                Contact
              </NavLink>
            </li>
           
          </ul>


<div className="galaxy"></div>
<div id="search-container">
  <div className="nebula"></div>
  <div className="starfield"></div>
  <div className="cosmic-dust"></div>
  <div className="cosmic-dust"></div>
  <div className="cosmic-dust"></div>

  <div className="stardust"></div>

  <div className="cosmic-ring"></div>

  <div id="main">
    <input
      className="input"
      name="text"
      type="text"
      placeholder="Search Blue..."
    />
    <div id="input-mask"></div>
    <div id="cosmic-glow"></div>
    <div className="wormhole-border"></div>
    <div id="wormhole-icon">
      <svg
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="2"
        stroke="#a9c7ff"
        fill="none"
        height="24"
        width="24"
        viewBox="0 0 24 24"
      >
        <circle r="10" cy="12" cx="12"></circle>
        <path
          d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        ></path>
        <path d="M2 12h20"></path>
      </svg>
    </div>
    <div id="search-icon">
      <svg
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="2"
        stroke="url(#cosmic-search)"
        fill="none"
        height="24"
        width="24"
        viewBox="0 0 24 24"
      >
        <circle r="8" cy="11" cx="11"></circle>
        <line y2="16.65" x2="16.65" y1="21" x1="21"></line>
        <defs>
          <linearGradient gradientTransform="rotate(45)" id="cosmic-search">
            <stop stopColor="#a9c7ff" offset="0%"></stop>
            <stop stopColor="#6e8cff" offset="100%"></stop>
          </linearGradient>
        </defs>
      </svg>
    </div>
  </div>
</div>










          
<div
  aria-label="User Login Button"
  tabIndex="0"
  role="button"
  className="user-profile"
>

 <NavLink to="/login">
  <div className="user-profile-inner">
     
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <g data-name="Layer 2" id="Layer_2">
        <path
          d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z"
        ></path>
      </g>
    </svg>
    <em>Log in</em>
    
    
    
  </div>
  </NavLink>
</div>




          <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
          <div className="offcanvas offcanvas-end text-bg-white" tabIndex="-1" id="offcanvasDarkNavbar" aria-labelledby="offcanvasDarkNavbarLabel">
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasDarkNavbarLabel"><SiBigbluebutton /> BLUE</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div className="offcanvas-body">
        <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li className="nav-item">
            <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
          </li>
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Dropdown
            </a>
            <ul className="dropdown-menu dropdown-menu-dark">
              <li><a className="dropdown-item" href="#">Action</a></li>
              <li><a className="dropdown-item" href="#">Another action</a></li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li><a className="dropdown-item" href="#">Something else here</a></li>
            </ul>
          </li>
        </ul>
        <form className="d-flex mt-3" role="search">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
          <button className="btn btn-success" type="submit">Search</button>
        </form>
      </div>


      


      <hr className="border-secondary mt-4" />
        <div className="text-center text-secondary small">
            <p>Made by Ruchit Bartariya</p>
          © {new Date().getFullYear()} BLUE | All rights reserved.
        </div>












    </div>     
            
          </div>
        
      </nav>

  );
};
