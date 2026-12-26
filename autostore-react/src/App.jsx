import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import SpecialOffer from './components/SpecialOffer';
import Footer from './components/Footer';
import WhyChooseUs from './components/WhyChooseUs';
import benefits from './benefits';
import About from './components/About';
import Contact from './components/Contact';
import './App.css';

function App() {
    return (
        <>
            <Header />
            <Hero />
            <Categories search="" />
            <Products />
            <SpecialOffer />
            <WhyChooseUs 
                title="WHY CHOOSE AUTOSTORE?"
                benefits={benefits} />
            <About />
            <Contact />
            <Footer />
        </>
    );
}

export default App;
