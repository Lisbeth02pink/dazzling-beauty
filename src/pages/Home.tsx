import Header from '../componentes/Header';
import Quotes from '../componentes/Quotes';
import Footer from '../componentes/Footer';
import ProductosVendidos from '../componentes/ProductosVendidos';
import Carousel from '../componentes/Carousel'; 
import Promociones from '../componentes/Promociones';
import InfiniteScroll from '../componentes/InfiniteScroll';
import '../styles/home.css';

export default function Home() {
  return (
    <>
      <Header />
      <Carousel />
      <InfiniteScroll />
      <ProductosVendidos />
      <Quotes />
      <Promociones />
      <Footer />
    </>
  );
}