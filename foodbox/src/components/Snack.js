import React from 'react'
import "../components/Masala.css"

import img1 from "../masalas/1.png"
import img2 from "../masalas/2.png"
import img3 from "../masalas/3.png"
import img4 from "../masalas/4.png"
import img5 from "../masalas/5.png"
import img6 from "../masalas/6.png"
import img7 from "../masalas/7.png"
import img11 from "../masalas/11.png"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'


function SnacksPage() {
    const dispatch=useDispatch()
    const product = [
        { id: 17, name: "kaju katli", Image: img1, price: 98, price1: 159 },
        { id: 18, name: "Palm Candy Tal Mishri", Image: img2, price: 98, price1: 159 },
        { id: 19, name: "Khus Angoori Petha 350g", Image: img3, price: 98, price1: 159 },
        { id: 20, name: "Khus Angoori  350g", Image: img4, price: 98, price1: 159 },

        { id: 21, name: "Kaju Katli", Image: img5, price: 98, price1: 159 },
        { id: 22, name: "Palm candy Tal", Image: img6, price: 98, price1: 159 },
        { id: 23, name: "Turmeric Kanji (250 ml)", Image: img7, price: 98, price1: 159 },
        { id: 24, name: "Kimchi 250gm", Image: img1, price: 98, price1: 159 },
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
                            <span > ₹{pro.price1}/-</span>
                        </p>
                        <button className='card-button'onClick={()=>dispatch(addToCart(pro))}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}


export default SnacksPage