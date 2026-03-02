import img1 from '../rice/1.png'
import img2 from '../rice/2.png'
import img3 from '../rice/3.png'
import img4 from '../rice/4.png'
import img5 from '../rice/5.png'
import img6 from '../rice/6.png'
import img7 from '../rice/7.png'
import img11 from '../rice/11.png'

import '../components/Probiotic.css'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'

function RicePage() {
    const dispatch=useDispatch()
    const product = [
        { id: 41, name: "Beetroot Kanji ( 250ml )", Image: img1, price: 98, price1: 159 },
        { id: 42, name: "Carrot Kanji (250 ml)", Image: img2, price: 98, price1: 159 },
        { id: 43, name: "Apple vinegar", Image: img5, price: 98, price1: 159 },
        { id: 44, name: "Kimchi 250gm", Image: img4, price: 98, price1: 159 },

        { id: 45, name: "Amla Turmeric Kanji", Image: img5, price: 98, price1: 159 },
        { id: 46, name: "Garlic Salt", Image: img6, price: 98, price1: 159 },
        { id: 47, name: "Turmeric Kanji (250 ml)", Image: img7, price: 98, price1: 159 },
        { id: 48, name: "Kimchi 250gm", Image: img1, price: 98, price1: 159 },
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

export default RicePage;