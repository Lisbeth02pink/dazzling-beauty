export default function Promociones() {
  const promos = [
    {
      id: 1,
      nombre: "Combo Skincare Glow",
      descripcion: "Rutina completa para una piel radiante.",
      precio: "S/ 89.90",
      precioAnterior: "S/ 129.90",
      descuento: "-30%",
      imagen:
        "https://media.falabella.com/falabellaPE/139661231_01/w=1200,h=1200,fit=pad",
    },
    {
      id: 2,
      nombre: "Set Makeup Pink",
      descripcion: "Paleta + labial + iluminador premium.",
      precio: "S/ 69.90",
      precioAnterior: "S/ 99.90",
      descuento: "-20%",
      imagen:
        "https://belcorpperu.vtexassets.com/arquivos/ids/398770/200121899-producto.jpg?v=639006078081230000p",
    },
    {
      id: 3,
      nombre: "Perfume Elegance",
      descripcion: "Fragancia femenina elegante y duradera.",
      precio: "S/ 149.90",
      precioAnterior: "S/ 199.90",
      descuento: "-25%",
      imagen:
        "https://media.falabella.com/falabellaPE/119633792_01/w=1200,h=1200,fit=pad",
    },
  ];

  return (
    <section className="promociones-destacadas">
      <div className="container">
        <div className="titulo">
          <h2>Promociones Destacadas</h2>
          <p>
            Aprovecha nuestras ofertas exclusivas por tiempo limitado.
          </p>
        </div>

        <div className="row g-4">
          {promos.map((promo) => (
            <div className="col-md-6 col-lg-4" key={promo.id}>
              <div className="card producto-card h-100 position-relative">
                
                <span className="badge position-absolute top-0 end-0 m-3">
                  {promo.descuento}
                </span>

                <img
                  src={promo.imagen}
                  alt={promo.nombre}
                  className="card-img-top"
                />

                <div className="card-body">
                  <span className="badge mb-2">PROMO</span>

                  <h5 className="card-title">{promo.nombre}</h5>

                  <p className="descripcion">
                    {promo.descripcion}
                  </p>

                  <p className="precio-original">
                    {promo.precioAnterior}
                  </p>

                  <p className="precio">{promo.precio}</p>

                  <button className="btn-agregar-promo">
                    <i className="bi bi-bag-heart-fill"></i>
                    Comprar Oferta
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}