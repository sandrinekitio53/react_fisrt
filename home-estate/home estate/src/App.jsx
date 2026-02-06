
import Header from './components/header/header'
import './App.css'
import Footer from './components/footer/footer'
import Testimonial from './components/testimonies/testimonial'
import Project from './components/project/project'
import About from './components/header/about/about'
import Contact from './components/contact/contact'
// import { ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css';
// import { Router,Route,Routes} from 'react-router-dom'

function App() {

  return (
    <div className="appcontainer">
      {/* <ToastContainer /> */}
      <Header/>
      <About/>
      <Project/>
      <Testimonial/>
      <Contact/>
      <Footer/>
    </div>
    
  )
}

export default App
