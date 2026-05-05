import logo from "../assets/logonavidad.png";

export default function Header() {
  return (
    <div className="header-section">
      <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-white">
          <div className="container">

            {/* LOGO */}
            <a className="navbar-brand" href="#">
              <div className="logo">
                <img  
                  src={logo}
                  alt="Dazzling Beauty Logo"
                  className="logo-img"
                />
              </div>
            </a>

            {/* BOTON MOBILE */}
            <button
              className="navbar-toggler border-0"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* MENU */}
            <div className="collapse navbar-collapse" id="navbarNav">

              <ul className="navbar-nav mx-auto">
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Inicio
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Productos
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Promociones
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Contacto
                  </a>
                </li>
              </ul>

              {/* CARRITO */}
              <ul className="navbar-nav ms-auto d-flex flex-row align-items-center iconos-navbar">
                <li className="nav-item">
                  <a
                    className="nav-link position-relative carrito-icon"
                    href="#"
                  >
                    <i className="bi bi-bag-heart fs-5"></i>

                    <span
                      className="badge rounded-pill position-absolute top-0 start-100 translate-middle"
                      id="cart-count"
                      style={{ background: "#e61b42" }}
                    >
                      0
                    </span>
                  </a>
                </li>
              </ul>

            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}