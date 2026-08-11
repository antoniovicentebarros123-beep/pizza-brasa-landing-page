import { CartProvider } from '@/hooks/useCart';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WhatsappFloatButton from '@/components/WhatsappFloatButton';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-carvao-950 font-body">
        <Header />
        <main>
          <Hero />
          <Menu />
          <About />
          <Contact />
        </main>
        <Footer />
        <CartDrawer />
        <WhatsappFloatButton />
      </div>
    </CartProvider>
  );
}

export default App;
