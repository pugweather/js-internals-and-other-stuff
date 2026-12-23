import {useState, useEffect, useRef} from "react"
import useDebounce from "./useDebounce"

const DEBOUNCE_DELAY = 300

export default function useAutocomplete(getData, limit, maxCacheSize) {

    const [query, setQuery] = useState('')
    const debouncedQuery = useDebounce(query, DEBOUNCE_DELAY)
    const [results, setResults] = useState([])
    const requestTime = useRef(0)
    const cache = useRef(new Map())

    useEffect(() => {

        const controller = new AbortController()

        if (!debouncedQuery.trim()) {
            setResults([])
            return
        }

        const queryNormalized = debouncedQuery.toLowerCase()
        if (cache.current.has(queryNormalized)) {
            
            console.log("CACHE HIT")

            const results = cache.current.get(queryNormalized)
            cache.current.delete(queryNormalized)
            cache.current.set(queryNormalized, results)

            setResults(results)
            return
        }

        const thisRequestTime = Date.now() / 1000
        requestTime.current = thisRequestTime
        getData(debouncedQuery, limit, controller.signal).then(d => {
            if (thisRequestTime < requestTime.current) return

            if (cache.current.size >= maxCacheSize) {
                cache.current.delete(cache.current.keys().next().value)
            }
            cache.current.set(queryNormalized, d.products)

            console.log("CACHE MISS")

            setResults(d.products)
        })

        return () => controller.abort()

    }, [debouncedQuery])

    return {
        query,
        setQuery,
        results
    }
}