import React from 'react'
import "./Navbar.css"
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <div className="navbar">
        <NavLink to="/">
        <h1 className='logoBrand'>CrystalWater</h1>
        </NavLink>
        <div className="pages">
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/filiallar">Filiallar</NavLink>
        </div>
      </div>

    </>
  )
}

export default Navbar