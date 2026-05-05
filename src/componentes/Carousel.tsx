import bannerofertas from "../assets/bannerofertas.jpg";
import bannernueva from "../assets/bannernueva.jpg";
import banner_navidad from "../assets/banner_navidad.png";



export default function Carousel() {
  const slides = [
  {
    id: 1,
    imagen: bannernueva,
    titulo: "Belleza que inspira",
    descripcion:
      "Descubre productos premium para resaltar tu esencia."
  },

  {
    id: 2,
    imagen: banner_navidad,
    titulo: "Skincare & Glam",
    descripcion:
      "Cuida tu piel con nuestras marcas exclusivas."
  },

  {
    id: 3,
    imagen: bannerofertas,
    titulo: "Ofertas Exclusivas",
    descripcion:
      "Promociones únicas por tiempo limitado."
  }
]

  return (

    <div
      id="carouselInicio"
      className="carousel slide mb-5"
      data-bs-ride="carousel"
    >

      {/* Indicadores */}
      <div className="carousel-indicators">

        {slides.map((slide, index) => (

          <button
            key={slide.id}
            type="button"
            data-bs-target="#carouselInicio"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : undefined}
          />

        ))}

      </div>

      {/* Slides */}
      <div className="carousel-inner rounded-4 shadow-lg">

        {slides.map((slide, index) => (

          <div
            key={slide.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >

            <img
              src={slide.imagen}
              className="d-block w-100 carousel-img"
              alt={slide.titulo}
            />

            <div className="carousel-caption">

              <h1 className="display-5 fw-bold animate__animated animate__fadeInDown">
                {slide.titulo}
              </h1>

              <p className="animate__animated animate__fadeInUp">
                {slide.descripcion}
              </p>

              <button className="btn btn-danger rounded-pill px-4 py-2 mt-2">
                Comprar Ahora
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Flechas */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselInicio"
        data-bs-slide="prev"
      >

        <span
          className="carousel-control-prev-icon"
          aria-hidden="true"
        ></span>

      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselInicio"
        data-bs-slide="next"
      >

        <span
          className="carousel-control-next-icon"
          aria-hidden="true"
        ></span>

      </button>

    </div>
  )
}