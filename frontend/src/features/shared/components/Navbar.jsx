import React from 'react'
import { useNavigate } from 'react-router'
import '../Nav.scss'

const Navbar = () => {
    let navigate = useNavigate()
    return (
        <nav className="nav">
            <div className="nav-inner">
                <p>Instagram</p>
                <button className="create-post-btn"onClick={()=>{
                    navigate('/create-post')
                }}>Create Post</button>
            </div>
        </nav>
    )
}

export default Navbar
