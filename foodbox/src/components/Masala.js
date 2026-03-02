import React from 'react'
import "../components/Masala.css"

import img1 from '../Snackss/1.png'
import img2 from '../Snackss/2.png'
import img3 from '../Snackss/3.png'
import img4 from '../Snackss/4.png'
import img5 from '../Snackss/5.png'
import img6 from '../Snackss/6.png'
import img7 from '../Snackss/7.png'
import img8 from '../Snackss/8.png'
import img11 from '../Snackss/11.png'


import { addToCart } from '../redux/cardSlice'
import { useDispatch } from 'react-redux'

function MasalaPage() {
    const dispatch = useDispatch()


    const product = [
        { id: 53, name: "kaju katli", Image: img1, price: 98, price1: 159 },
        { id: 54, name: "Palm Candy Tal Mishri", Image: img2, price: 98, price1: 159 },
        { id: 55, name: "Khus Angoori Petha 350g", Image: img3, price: 98, price1: 159 },
        { id: 56, name: "Khus Angoori  350g", Image: img4, price: 98, price1: 159 },

        { id: 57, name: "Kaju Katli", Image: img5, price: 98, price1: 159 },
        { id: 58, name: "Palm candy Tal", Image: img6, price: 98, price1: 159 },
        { id: 59, name: "Turmeric Kanji (250 ml)", Image: img7, price: 98, price1: 159 },
        { id: 60, name: "Kimchi 250gm", Image: img8, price: 98, price1: 159 },
    ]
    return (
        <div>
            <img className='imges-pro' src={img11} />
            <div className='container'>
                {product.map((pro) => (
                    <div className='card' key={pro.id}>
                        <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
                        <h3 className='card-name'>{pro.name}</h3>
                        <p className='card-price'>₹{pro.price}/-
                            <span >₹ {pro.price1}/-</span>
                        </p>
                        <button className='card-button' onClick={() => dispatch(addToCart(pro))}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}


export default MasalaPage