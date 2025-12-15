import { Routes, Route, NavLink } from 'react-router-dom'
import { GetProducts } from './pages/GetProducts'
import { GetProductsById } from './pages/GetProductsById'
import { PostProducts } from './pages/PostProducts'
import './App.css'

export const App=()=> {
 
  return (
    <>
     <nav className="navbar navbar-expand-sm navbar-light bg-light">
       <div className="container-fluid">
    <NavLink className="navbar-brand" to="/">Menü</NavLink>

    {/* Hamburger gomb */}
    <button 
      className="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarNav" 
      aria-controls="navbarNav" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink to={'/'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-safe2"></i>Termékek</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={'/ujtermek'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-pencil-square"></i>Új termék</span>
            </NavLink>
          </li>
        </ul>
      </div>
      </div>
    </nav>

    <Routes>
      <Route path="/" element={<GetProducts />}></Route>
      <Route path="/ujTermek" element={<PostProducts/>}></Route>
      <Route path="/:productId" element={<GetProductsById/>}></Route>
    </Routes>

    </>
  )
}

export default App
