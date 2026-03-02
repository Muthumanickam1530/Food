import { createSlice } from '@reduxjs/toolkit'

const data = localStorage.getItem("storedata")

console.log(JSON.parse(data))

const initialState = JSON.parse(data) ? JSON.parse(data) : {
    value: 0,
    redBall: 0,
    blueBall: 0,
    greenBall: 0
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
            localStorage.setItem("storedata", JSON.stringify(state))
        },
        incrementRedball: (state) => {
            state.redBall += 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        incrementBlueball: (state) => {
            state.blueBall += 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        incrementGreenball: (state) => {
            state.greenBall += 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        decrement: (state) => {
            state.value -= 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        decrementRedball: (state) => {
            state.redBall -= 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        decrementBlueball: (state) => {
            state.blueBall -= 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        decrementGreenball: (state) => {
            state.greenBall -= 1
            localStorage.setItem("storedata", JSON.stringify(state))

        },
        incrementByAmount: (state, action) => {
            state.value += action.payload
            localStorage.setItem("storedata", JSON.stringify(state))

        },

    },
})

// Action creators are generated for each case reducer function
export const { increment, incrementRedball, incrementBlueball, incrementGreenball, decrement,
    decrementRedball, decrementBlueball, decrementGreenball, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer