import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LegalPage from './pages/LegalPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ProductsPage from './pages/ProductsPage'
import VerProductosTempPage from './pages/VerProductosTempPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<ProductsPage />} />
        <Route path="/productos/:productId" element={<ProductDetailPage />} />
        {/* TEMPORAL: eliminar VerProductosTempPage y esta ruta cuando el catálogo definitivo esté listo */}
        <Route path="/ver-productos" element={<VerProductosTempPage />} />
        <Route path="/legales/:slug" element={<LegalPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
