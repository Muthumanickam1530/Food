import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart, calculateTotal, updateQuantity } from '../redux/cardSlice'
import '../components/Probiotic.css'
import "../components/CartPage.css"
import { useEffect } from 'react'

function CartPage() {
    const cartItems = useSelector((state) => state.cart.cartItems)
    const totalAmount = useSelector((state) => state.cart.totalAmount)
    const dispatch = useDispatch()


    useEffect(() => { dispatch(calculateTotal()); }, [cartItems, dispatch]);

    return (
        <div>
            <h1 className='cart-head'>Cart Products</h1>
            <div className='container cart-contain'>
                <div className='row'>
                    {cartItems.map((pro) => (
                        <div className='col-3'>
                            <div className='card main' key={pro.id}>
                                <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
                                <h3 className='card-name ca-name'>{pro.name}</h3>
                                <p className='carts-price ca-price'>₹{pro.price}/-
                                    <span > ₹ {pro.price1}/-</span>
                                </p>

                                <div className='cart-divvv' width={500}>
                                    <button className='cart-increament' onClick={() => dispatch(updateQuantity({ id: pro.id, change: -1 }))}>
                                        -
                                    </button>
                                    <span className='cart-span' style={{ margin: "0 10px" }}>{pro.quantity}</span>
                                    <button className='cart-decreament' onClick={() => dispatch(updateQuantity({ id: pro.id, change: 1 }))}>
                                        +
                                    </button>
                                </div>

                                <td className='cart-main-price'>₹{pro.price * pro.quantity}/-</td>
                                <p className='raycolor'>Delivery by tomorrow</p>
                                <p className='vv'>Delivery Free</p>


                                <button className='card-button' onClick={() => dispatch(removeFromCart(pro.id))}>Remove </button>

                            </div>
                        </div>

                    ))}

                </div>

            </div>
            <h3> Total Amount: ₹{totalAmount}/- </h3>

        </div>
    )
}

export default CartPage;