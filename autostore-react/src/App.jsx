import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SpecialOffer from './components/SpecialOffer';
import Footer from './components/Footer';
import './App.css';

function App() {
    const [search, setSearch] = useState("");

    return (
        <>
            <Header search={search} setSearch={setSearch} />
            <Hero />
            <Categories search={search} />
            <SpecialOffer />
            <Footer />
        </>
    );
}

export default App;