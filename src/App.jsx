import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LegalPage from './pages/LegalPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/legales/:slug" element={<LegalPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
