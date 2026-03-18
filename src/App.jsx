import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import PageMain from './pages/PageMain/PageMain'
import ProductsPage from './pages/ProductsPage/App'
import PageHistory from './pages/PageHistory/App'

function App() {


  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<PageMain/>}/>
      <Route path='/products' element={<ProductsPage/>}/>
      <Route path='/history' element={<PageHistory/>}/>


     </Routes>
     </BrowserRouter>

    </>
  )
}

export default App
