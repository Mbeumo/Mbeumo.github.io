//import React from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'

import './App.css'
import { Portfolio } from './UI/Portfolio'
import { AccomplishmentDetail } from './UI/AccomplishmentDetails'
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

const AnimatedRoutes= () => {
    const location = useLocation();

    return (
        // AnimatePresence allows exit + enter transitions
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Portfolio />} />
                <Route path="/accomplishments/:category" element={<AccomplishmentDetail />} />
            </Routes>
        </AnimatePresence>
    );
};
function App() {
    return (
        <Router>
            <AnimatedRoutes />
        </Router>
    );
}

export default App
