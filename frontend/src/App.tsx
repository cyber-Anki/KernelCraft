import React, { useState } from 'react'
import LandingPage from './pages/LandingPage'
import SimulationPage from './pages/SimulationPage'

function App() {
    const [currentPage, setCurrentPage] = useState<'landing' | 'simulation'>('landing');

    return (
        <>
            {currentPage === 'landing' && <LandingPage onNavigate={setCurrentPage} />}
            {currentPage === 'simulation' && <SimulationPage onNavigate={setCurrentPage} />}
        </>
    )
}

export default App
