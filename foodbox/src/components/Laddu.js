import img1 from '../laddu/1.png'
import img2 from '../laddu/2.png'
import img3 from '../laddu/3.png'
import img4 from '../laddu/4.png'
import img11 from '../laddu/11.png'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cardSlice'
import '../components/Probiotic.css'

function LadduPage() {
    const dispatch=useDispatch()
    const product = [
        { id: 49, name: "Beetroot Kanji ( 250ml )", Image: img1, price: 98, price1: 159 },
        { id: 50, name: "Carrot Kanji (250 ml)", Image: img2, price: 98, price1: 159 },
        { id: 51, name: "Apple vinegar", Image: img3, price: 98, price1: 159 },
        { id: 52, name: "Kimchi 250gm", Image: img4, price: 98, price1: 159 },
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
                        <button className='card-button'onClick={()=>dispatch(addToCart(pro))}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LadduPage;