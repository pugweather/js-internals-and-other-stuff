import {useState, useEffect} from "react"
import useDebounce from "./useDebounce"

const DEBOUNCE_DELAY = 300

export default function useAutocomplete() {

    const [query, setQuery] = useState('')
    const debouncedQuery = useDebounce(query, DEBOUNCE_DELAY)
    
    useEffect(() => {
        setQuery(debouncedQuery)
    }, [debouncedQuery])

    return {
        debouncedQuery,
        setQuery
    }
}