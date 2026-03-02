import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
    increment, decrement, incrementRedball, incrementBlueball, incrementGreenball, decrementBlueball,
    decrementRedball, decrementGreenball, incrementByAmount
} from './redux/countersSlice'
const Practiseredux = () => {

    const data = useSelector((state) => state.counter)
    const dispatch = useDispatch()
    console.log(data)
    return (
        <div>

            <button onClick={() => dispatch(increment())}>inc</button>

            <h1>Count Value :{data.value}</h1>

            <button onClick={() => dispatch(decrement())}>dec</button>

            <button onClick={() => dispatch(incrementByAmount(1180))}>incrementBy Amount</button>
            <hr />

            <button onClick={() => dispatch(incrementRedball())}>inc-Redball </button>

            <h1>Red Ball Count Value : {data.redBall}</h1>
            <button onClick={() => dispatch(decrementRedball())}>dec-Redball </button>
            <hr />

           

        </div>
    )
}

export default Practiseredux