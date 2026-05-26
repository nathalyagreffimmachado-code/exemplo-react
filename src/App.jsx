  
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import List from './components/list'
import Home from './pages/home'
import About from './pages/About'
import SingUp from './pages/SignUp'

function App() {

  return (
  
    <>
      <Header />
     <Routes>
      <Route path="/"element={<Home/>} />
        {/* <Route path="/about"element={<About />} />
          <Route path="/signup"element={<SingUp />} /> */}
     </Routes>
      <Footer />
 </>
)

}

export default App
