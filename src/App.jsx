import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import BlogsPage from './Pages/Blogs'
import BlogPostPage from './Pages/SingleBlog'
import About from './Pages/About'
import Contact from './Pages/Contact'
import ScrollToTop from './Components/ScrollToTop'

function App() {

  return (
    <>
      <div className='overflow-hidden'>
        <BrowserRouter>
        <ScrollToTop/>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/blogs' element={<BlogsPage/>}/>
          <Route path='/blog/:id' element={<BlogPostPage/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
