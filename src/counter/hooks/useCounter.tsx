import { useState } from "react"

export const useCounter = (initialValue: number = 5) => {

    const [counter, setCounter] = useState(initialValue)

    const handleIncrement = () => {
        setCounter(counter + 1)
    }

    const handleDecrement = () => {
        setCounter(prevState => prevState - 1)
    }

    const handleReset = () => {
        setCounter(initialValue)
    }


    return {
        //Values
        counter,

        //Methods - Actions
        handleIncrement,
        handleDecrement,
        handleReset
    }
}
