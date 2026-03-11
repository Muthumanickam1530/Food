import React from 'react'
import "./Nav.css"
import img1 from '../logo/logo1.png'
import { Link } from 'react-router-dom'

const HomePage = () => {
    return (
        <div>
            <div className='pink'>Get 10% OFF on Orders Value Above ₹999 (CODE -DW10) | FREE DELIVERY ABOVE ₹499 | COD Available Across India</div>

            <div>
                <nav className='navbar'>
                    <div className='navimage'>
                        <Link to="/">
                            <img src={img1} className='lol'></img>

                        </Link>

                    </div>

                    <ul className='nav'>
                        <li><Link to='/two'>SWEETS</Link></li>
                        <li><Link to='/three'>SNACKS</Link></li>
                        <li><Link to='/four'>PICKLE</Link></li>
                        <li><Link to='ten'>MASALAS</Link></li>
                        <li><Link to='/five'>MUKHWAS</Link></li>
                        <li><Link to='/eight'>REGIONAL RICE</Link></li>
                        <li><Link to='/nine'>SANKRANTI</Link></li>
                        <li><Link to='/seven'>PROBIOTIC</Link></li>
                        <li><Link to="/demo">ADMINPAGE</Link></li>
                        <li><Link to="/logout">Logout</Link></li>
                     
                    </ul>
                    <ul className='nav'>
                        <li className='geep'>
                            <Link to="/login"> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="we lucide lucide-circle-user-round-icon lucide-circle-user-round oom"><path d="M18 20a6 6 0 0 0-12 0" /><circle cx="12" cy="10" r="4" /><circle cx="12" cy="12" r="10" /></svg>
                            </Link>
                        </li>
                        <li className='car'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search oom"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></li>
                        <li className='bike'>
                            <Link to="/cart">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart-icon lucide-shopping-cart oom"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                            </Link>
                        </li>
                        <li><Link to="/valid"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-out-icon lucide-log-out"><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /></svg>
                        </Link ></li>
                    </ul> </nav>
            </div>

        </div>
    )
}

export default HomePage