

interface Producto {
  id: number
  nombre: string
  descripcion: string
  precio: number
  imagen: string
  categoria: string
}

const productos: Producto[] = [
  {
    id: 1,
    nombre: "Labial Matte Pink",
    descripcion: "Color intenso y larga duración.",
    precio: 39.90,
    imagen: "https://media.falabella.com/falabellaPE/129845287_1/w=1500,h=1500,fit=cover",
    categoria: "Maquillaje"
  },
  {
    id: 2,
    nombre: "Serum Facial Glow",
    descripcion: "Hidratación profunda para tu piel.",
    precio: 79.90,
    imagen: "https://belcorpperu.vtexassets.com/arquivos/ids/451668-800-800?v=639093774184500000&width=800&height=800&aspect=true",
    categoria: "Skincare"
  },
  {
    id: 3,
    nombre: "Perfume Elegance",
    descripcion: "Fragancia premium femenina.",
    precio: 129.90,
    imagen: "https://media.falabella.com/falabellaPE/136628730_01/public",
    categoria: "Perfumes"
  },
  {
    id: 4,
    nombre: "Paleta Nude Luxury",
    descripcion: "Sombras elegantes y sofisticadas.",
    precio: 89.90,
    imagen: "https://media.falabella.com/falabellaPE/152747113_01/w=1200,h=1200,fit=pad",
    categoria: "Maquillaje"
  }
]

export default function ProductosVendidos() {

  return (
    <section className="productos-vendidos">

      <div className="container">

        {/* Título */}
        <div className="titulo">

          <h2>
            Productos Más Vendidos
          </h2>

          <p>
            Descubre nuestros productos favoritos
            que más aman nuestros clientes.
          </p>

        </div>

        {/* Productos */}
        <div className="row g-4">

          {productos.map((producto) => (

            <div
              className="col-12 col-sm-6 col-lg-3"
              key={producto.id}
            >

              <div className="card producto-card h-100">

                <img
                  src={producto.imagen}
                  className="card-img-top p-3"
                  alt={producto.nombre}
                />

                <div className="card-body">

                  <span className="text-muted">
                    {producto.categoria}
                  </span>

                  <h5 className="card-title mt-2">
                    {producto.nombre}
                  </h5>

                  <p className="descripcion">
                    {producto.descripcion}
                  </p>

                  <p className="precio">
                    S/. {producto.precio.toFixed(2)}
                  </p>

                  <button className="btn-agregar-destacado">

                    <i className="bi bi-cart-plus"></i>

                    Agregar al carrito

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}