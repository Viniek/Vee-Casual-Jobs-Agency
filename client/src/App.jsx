
import './App.css'
import {Routes,BrowserRouter,Route} from "react-router-dom"
import Home from './Pages/Home/Home'
import Header from './assets/Components/Header/Header'
import Footer from './assets/Components/Footer/Footer'

function App() {
 
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/" element={<Home />}/>
    </Routes>
    <Footer/>
    </BrowserRouter>

    </>
  )
}

export default App
