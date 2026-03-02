import React from 'react'
import "../components/Second.css"

import img11 from "../Murukku/11.png"
import img1 from "../Murukku/1.png"
import img2 from "../Murukku/2.png"
import img3 from "../Murukku/3.png"
import img4 from "../Murukku/4.png"
import img5 from "../Murukku/5.png"
import img6 from "../Murukku/6.png"
import img7 from "../Murukku/7.png"
import img8 from "../Murukku/8.png"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'

function MurukkuPage() {
    const dispatch=useDispatch()
    const product = [
        { id: 25, name: "kaju katli", Image: img1, price: 449, price1: 599 },
        { id: 26, name: "Palm Candy Tal Mishri", Image: img2, price: 259, price1: 299},
        { id: 27, name: "Khus Angoori Petha", Image: img3, price: 449, price1: 599 },
        { id: 28, name: "Kimchi", Image: img4, price: 259, price1: 299},

        { id: 29, name: "kaju katli", Image: img5, price: 449, price1: 599 },
        { id: 30, name: "Palm Candy Tal Mishri", Image: img6, price: 259, price1: 299},
        { id: 31, name: "Turmeric Kanji", Image: img7, price: 449, price1: 599 },
        { id: 32, name: "Kimchi ", Image: img8, price: 259, price1: 299},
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
                            <span > ₹ {pro.price1}/-</span>
                        </p>
                        <button className='card-button' onClick={()=>dispatch(addToCart(pro))}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MurukkuPage