import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap-grid.min.css';
import 'bootstrap/dist/css/bootstrap-utilities.min.css';

import Header from './components/Header';
import Footer from './components/Footer';
import AllProducts from './components/AllProducts';
import './index.css';
import './App.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Header productsPage />
        <AllProducts />
        <Footer productsPage />
    </StrictMode>
);