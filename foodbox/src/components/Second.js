import React from 'react'
import "../components/Second.css"


import Banner from "../sweet/12.png"
import img1 from "../sweet/1.png"
import img2 from "../sweet/2.png"
import img3 from "../sweet/3.png"
import img4 from "../sweet/4.png"
import img5 from "../sweet/5.png"
import img6 from "../sweet/6.png"
import img7 from "../sweet/7.png"
import img8 from "../sweet/8.png"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'


function  SecondPage() {
    const diapatch=useDispatch()
    const product = [
        { id: 33, name: "kaju katli", Image: img1, price: 399, price1:480 },
        { id: 34, name: "Palm Candy", Image: img2, price: 299, price1: 359 },
        { id: 35, name: "Laddu", Image: img3, price: 399, price1:480 },
        { id: 36, name: "Khus Angoori Petha ", Image: img4, price: 299, price1: 359 },

        { id: 37, name: "Palm Candy", Image: img5, price: 399, price1:480 },
        { id: 38, name: "Jam", Image: img6, price: 299, price1: 359 },
        { id: 39, name: "palkova 250gm", Image: img7, price: 399, price1:480 },
        { id: 40, name: "kaju katli", Image: img8, price: 299, price1: 359 },
    ]
    return (
        <div>
            <img className='imges-pro' src={Banner} />
            <div className='container'>
                {product.map((pro) => (
                    <div className='card' key={pro.id}>
                        <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
                        <h3 className='card-name'>{pro.name}</h3>
                        <p className='card-price'>₹{pro.price}/-
                            <span > ₹{pro.price1}/-</span>
                        </p>
                        <button className='card-button' onClick={()=>diapatch(addToCart(pro))}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SecondPage