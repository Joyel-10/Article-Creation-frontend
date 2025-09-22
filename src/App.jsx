
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Header from './Component/Header';
import Footer from './Component/Footer';
import Hero from './Component/Hero';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Article from './Pages/Article';
import { Routes, Route } from 'react-router-dom';
import Previw from './Component/Previw';
import Edit from './Component/Edit';
import Archive from './Pages/Archive';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NotFound from './Pages/NotFound';
import Login2 from './Pages/Login2';
import Register1 from './Pages/Register1';




function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route path='/article' element={<Article />} />
        <Route path='/login' element={<Login2 />} />
        <Route path='/register' element={<Register1 />} />
       
        <Route path='/previw' element={<Previw />} />

        <Route path="/edit/:id" element={<Edit />} />
        <Route path='/archive' element={<Archive />} />
  
       
       
        <Route path='*' element={<NotFound />} />

      </Routes>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />

    </>
  )
}

export default App
