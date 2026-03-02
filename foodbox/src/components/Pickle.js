import React from 'react'
import "../components/Pickle.css"

import img1 from "../pickle/1.png"
import img2 from "../pickle/2.png"
import img3 from "../pickle/3.png"
import img4 from "../pickle/4.png"
import img5 from "../pickle/5.png"
import img6 from "../pickle/6.png"
import img7 from "../pickle/1.png"
import img11 from "../pickle/11.png"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'


function  PicklePage() {
    const dispatch=useDispatch()
    const product = [
        { id: 25, name: "kaju katli", Image: img1, price: 399, price1: 480 },
        { id: 26, name: "Palm Candy", Image: img2, price: 299, price1: 359 },
        { id: 27, name: "Laddu", Image: img3, price: 399, price1: 480 },
        { id: 28, name: "Khus Angoori Petha ", Image: img4, price: 299, price1: 359 },

        { id: 29, name: "Palm Candy", Image: img5, price: 399, price1: 480 },
        { id: 30, name: "Jam", Image: img6, price: 299, price1: 359},
        { id: 31, name: "palkova 250gm", Image: img7, price: 399, price1: 480 },
        { id: 32, name: "kaju katli", Image: img1, price: 299, price1: 359 },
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


export default PicklePage