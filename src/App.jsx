
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import Products from './pages/Products'
import ViewProduct from './pages/ViewProduct'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import PageNotFound from './pages/PageNotFound'
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/products' element={<Products />} />
        <Route path='/view-product/:id' element={<ViewProduct />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
