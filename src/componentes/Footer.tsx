
export default function Footer() {
  return (
    <div className="footer-section mt-5">
      <footer className="footer-premium-dazzling">

        <div className="footer-wave">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <path
              fill="#e61b42"
              d="M0,50 C240,90 480,10 720,50 C960,90 1200,10 1440,50 L1440,100 L0,100 Z"
              opacity="0.3"
            />

            <path
              fill="#e61b42"
              d="M0,60 C360,20 600,80 840,40 C1080,0 1320,100 1440,60 L1440,100 L0,100 Z"
              opacity="0.5"
            />

            <path
              fill="#e61b42"
              d="M0,70 C240,30 480,90 720,50 C960,10 1200,80 1440,40 L1440,100 L0,100 Z"
            />
          </svg>
        </div>

        <div className="container py-5">

          <div className="row g-4">

            {/* Marca */}
            <div className="col-lg-4 col-md-6">

              <div className="footer-brand-premium">

                <h4 className="mb-3">
                  <i className="bi bi-gem me-2"></i>
                  Dazzling Beauty
                </h4>

                <p className="footer-text mb-3">
                  Tu belleza, nuestra pasión.
                </p>

                <div className="footer-contact-list">

                  <div className="contact-item-premium">
                    <i className="bi bi-geo-alt-fill"></i>

                    <span>
                      Calle Los Faiques 123, Lima
                    </span>
                  </div>

                  <div className="contact-item-premium">
                    <i className="bi bi-telephone-fill"></i>

                    <span>
                      +51 924 821 531
                    </span>
                  </div>

                  <div className="contact-item-premium">
                    <i className="bi bi-envelope-fill"></i>

                    <span>
                      info@dazzlingbeauty.pe
                    </span>
                  </div>

                </div>

              </div>

            </div>

            {/* Enlaces */}
            <div className="col-lg-3 col-md-6">

              <h5 className="footer-heading-premium mb-3">
                Enlaces Rápidos
              </h5>

              <ul className="footer-links-premium">

                <li>
                  <a href="/">
                    <i className="bi bi-chevron-right"></i>
                    Inicio
                  </a>
                </li>

                <li>
                  <a href="/productos">
                    <i className="bi bi-chevron-right"></i>
                    Productos
                  </a>
                </li>

                <li>
                  <a href="/promociones">
                    <i className="bi bi-chevron-right"></i>
                    Promociones
                  </a>
                </li>

                <li>
                  <a href="/contacto">
                    <i className="bi bi-chevron-right"></i>
                    Contacto
                  </a>
                </li>

              </ul>

            </div>

            {/* Categorías */}
            <div className="col-lg-2 col-md-6">

              <h5 className="footer-heading-premium mb-3">
                Categorías
              </h5>

              <ul className="footer-links-premium">

                <li>
                  <a href="#">
                    <i className="bi bi-chevron-right"></i>
                    Skincare
                  </a>
                </li>

                <li>
                  <a href="#">
                    <i className="bi bi-chevron-right"></i>
                    Maquillaje
                  </a>
                </li>

                <li>
                  <a href="#">
                    <i className="bi bi-chevron-right"></i>
                    Perfumes
                  </a>
                </li>

                <li>
                  <a href="#">
                    <i className="bi bi-chevron-right"></i>
                    Cabello
                  </a>
                </li>

              </ul>

            </div>

            {/* Redes */}
            <div className="col-lg-3 col-md-6">

              <h5 className="footer-heading-premium mb-3">
                Síguenos
              </h5>

              <p className="footer-text mb-3">
                Mantente al día con nuestras últimas novedades
              </p>

              <div className="social-premium mb-4">

                <a
                  href="#"
                  className="social-icon-premium"
                >
                  <i className="bi bi-facebook"></i>
                </a>

                <a
                  href="https://wa.me/51924821531"
                  target="_blank"
                  className="social-icon-premium"
                >
                  <i className="bi bi-whatsapp"></i>
                </a>

                <a
                  href="#"
                  className="social-icon-premium"
                >
                  <i className="bi bi-instagram"></i>
                </a>

                <a
                  href="#"
                  className="social-icon-premium"
                >
                  <i className="bi bi-tiktok"></i>
                </a>

              </div>

              <div className="payment-badge">

                <i className="bi bi-shield-check me-2"></i>

                <span>
                  Pago Seguro
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom-premium">

          <div className="container">

            <div className="row align-items-center">

              <div className="col-md-6 text-center text-md-start">

                <p className="mb-0">
                  &copy; 2025
                  <strong> Dazzling Beauty </strong>
                  . Todos los derechos reservados.
                </p>

              </div>

              <div className="col-md-6 text-center text-md-end">

                <p className="mb-0">
                  Hecho con
                  <i className="bi bi-heart-fill text-danger mx-1"></i>
                  en Perú
                </p>

              </div>

            </div>

          </div>

        </div>

      </footer>
    </div>
  )
}