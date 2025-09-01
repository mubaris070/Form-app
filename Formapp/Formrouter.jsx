import React from 'react'
import Register from './Register'
import Login from './Login'
import Home from './Home'
import{BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"

function Formrouter() {
  return (
        <Router>
              <div>

                {/* <nav>
                  <Link to="/">Register</Link><br/>
                    <Link to="/login">Login</Link><br/>
                  <Link to="/home">Home</Link>
                </nav> */}

                <Routes>
                  <Route path="/" element={<Register/>}/>
                  <Route path="/login" element={<Login/>}/>
                  <Route path="/home" element={<Home/>}/>
                </Routes>

               </div>
  
        </Router>

  )
}

export default Formrouter