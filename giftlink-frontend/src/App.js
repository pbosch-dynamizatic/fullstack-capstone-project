import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainPage from './components/MainPage/MainPage';
import LoginPage from './components/LoginPage/LoginPage';
import RegisterPage from './components/RegisterPage/RegisterPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import SearchPage from './components/SearchPage/SearchPage';
import DetailsPage from './components/DetailsPage/DetailsPage';
import { Link } from 'react-router-dom';

function App() {
    return (
        <>
            <Navbar>
                <li className="nav-item">
                    <a className="nav-link" href="/app">Gifts</a>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/app/search">Search</Link>
                </li>

            </Navbar>

            <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/app" element={<MainPage />} />
                <Route path="/app/login" element={<LoginPage />} />
                <Route path="/app/register" element={<RegisterPage />} />
                <Route path="/app/search" element={<SearchPage />} />
                <Route path="/app/product/:productId" element={<DetailsPage />} />
            </Routes>
        </>
    );
}

export default App;