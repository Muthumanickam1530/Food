import img1 from '../probiotic/1.png'
import img2 from '../probiotic/3.png'
import img3 from '../probiotic/5.png'
import img4 from '../probiotic/7.png'
import img5 from '../probiotic/2.png'
import img6 from '../probiotic/4.png'
import img7 from '../probiotic/6.png'
import img8 from '../probiotic/8.png'
import img10 from '../probiotic/10.png'

import '../components/Probiotic.css'

function ProbioticPage() {
    const product = [
        { id: 1, name: "Beetroot Kanji ( 250ml )", Image: img1, price: 98, price1: 159 },
        { id: 2, name: "Carrot Kanji (250 ml)", Image: img2, price: 98, price1: 159 },
        { id: 3, name: "Apple vinegar", Image: img3, price: 98, price1: 159 },
        { id: 4, name: "Kimchi 250gm", Image: img4, price: 98, price1: 159 },

        { id: 5, name: "Amla Turmeric Kanji", Image: img5, price: 98, price1: 159 },
        { id: 6, name: "Garlic Salt", Image: img6, price: 98, price1: 159 },
        { id: 7, name: "Turmeric Kanji (250 ml)", Image: img7, price: 98, price1: 159 },
        { id: 8, name: "Kimchi 250gm", Image: img8, price: 98, price1: 159 },
    ]
    return (
        <div>
            <img className='imges-pro' src={img10} />
            <div className='container'>
                {product.map((pro) => (
                    <div className='card' key={pro.id}>
                        <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
                        <h3 className='card-name'>{pro.name}</h3>
                        <p className='card-price'>₹{pro.price}/-
                            <span >₹ {pro.price1}/-</span>
                        </p>
                        <button className='card-button'>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProbioticPage;