import {useState, useEffect} from "react"

export default function useDebounce(value, delayMs) {

    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedValue(value)
        }, delayMs)
        
        return () => clearTimeout(timeoutId)
    })

    return debouncedValue
}