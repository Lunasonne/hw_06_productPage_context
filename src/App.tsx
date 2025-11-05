
import { Route, Routes } from 'react-router-dom'
import './App.css'
import ProductsPage from './components/ProductsPage/ProductsPage'
import LayOut from './components/LayOut/LayOut'
import Home from './components/Home/Home'
import ProductPage from './components/ProductsPage/ProductPage'


function App() {

  return (
    <Routes>
      <Route path="/" element={<LayOut />}>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="/productspage" element={<ProductsPage />} />
        <Route path="/productspage/:productId" element={<ProductPage />} />
      </Route>
    </Routes>
  )
}
export default App
