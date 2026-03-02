import React from 'react'
import img11 from "../images/bannerinfront.png"
import imgw from "../images/w.png"
import imgx from "../images/x.png"
import imgy from "../images/y.png"
import imgz from "../images/z.png"
import "../components/First.css"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'
function FirstPage() {

  const diapatch = useDispatch()

  const product = [
    { id: 9, name: "Beetroot Kanji ( 250ml )", Image: imgz, price: 98.00, price1: 159.00 },
    { id: 10, name: "Kimachi ", Image: imgy, price: 98.00, price1: 159.00 },
    { id: 11, name: "Apple vinegar", Image: imgx, price: 98.00, price1: 159.00 },
    { id: 12, name: "carrot kanjo(250ml)", Image: imgw, price: 98.00, price1: 159.00 },

    { id: 13, name: "Beetroot kanji(250ml)", Image: imgz, price: 98.00, price1: 159.00 },
    { id: 14, name: "Kimachi", Image: imgy, price: 98.00, price1: 159.00 },
    { id: 15, name: "Aple vinigar", Image: imgx, price: 98.00, price1: 159.00 },
    { id: 16, name: "Kimachi 250gm", Image: imgw, price: 99.00, price1: 159.00 },
  ]
  return (
    <div>
      <img className='imges-pros' src={img11} />
      <div className='container'>
        {product.map((pro) => ( 
          <div className='card' key={pro.id}>
            <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
            <h3 className='card-name'>{pro.name}</h3>
            <p className='card-price'>₹ {pro.price} /-
              <span > ₹ {pro.price1} /-</span>
            </p>
            <button className='card-button' onClick={() => diapatch(addToCart(pro))}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FirstPage