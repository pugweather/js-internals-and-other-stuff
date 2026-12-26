import {useState, useEffect, useRef} from "react"
import useDebounce from "./useDebounce"

const DEBOUNCE_DELAY = 300

export default function useAutocomplete(getData, limit = 10, maxCacheSize = 50, minChars = 3) {

    const [query, setQuery] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const debouncedQuery = useDebounce(query, DEBOUNCE_DELAY)
    const [results, setResults] = useState([])
    const [status, setStatus] = useState("idle")
    const requestTime = useRef(0)
    const cache = useRef(new Map())
    const [activeIndex, setActiveIndex] = useState(-1)
    const wrapperRef = useRef(null)

    console.log(status)
    console.log(results.length)

    // Results dropdown keyboard handling
    function handleKeyDown(e) {
        
        // All key events are for handling results dropdown so there must be a length
        // Plus it fixes NaN issue when results is 0 (anynum % 0 is NaN)
        if (results.length === 0) return

        if (e.key === "Enter") {
            e.preventDefault()
            if (activeIndex < 0) return
            console.log('COMMIT ACTION FOR: ' + JSON.stringify(results[activeIndex]))
            setIsOpen(false)
        }
        
        if (e.key === "Escape") {
            e.preventDefault()
            setIsOpen(false)
        }
        if (e.key === "ArrowUp") {
            e.preventDefault()
            setActiveIndex(prev => (prev - 1 + results.length) % results.length)
        }
        if (e.key === "ArrowDown") {
            e.preventDefault()
            setActiveIndex(prev => (prev + 1) % results.length)
        }
    }

    function handleInputChange(e) {

        const newQuery = e.target.value
        setQuery(newQuery)

        if (newQuery !== '') {
            setIsOpen(true)
        }
    }

    useEffect(() => {

        function handlePointerDown(e) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("pointerdown", handlePointerDown)
        return () => document.removeEventListener("pointerdown", handlePointerDown)

    }, [])

    useEffect(() => {

        const controller = new AbortController()
        if (debouncedQuery.trim().length < minChars) {
            setStatus("idle")
            setIsOpen(false)
            setResults([])
            return
        }

        const queryNormalized = debouncedQuery.toLowerCase()
        if (cache.current.has(queryNormalized)) {
            
            console.log("CACHE HIT")

            const results = cache.current.get(queryNormalized)
            cache.current.delete(queryNormalized)
            cache.current.set(queryNormalized, results)

            setIsOpen(true)
            setStatus("success")
            setResults(results)
            setActiveIndex(-1)
            return
        }

        setStatus("loading")

        const thisRequestTime = Date.now() / 1000
        requestTime.current = thisRequestTime
        getData(debouncedQuery, limit, controller.signal, minChars).then(d => {
            if (thisRequestTime < requestTime.current) return

            if (cache.current.size >= maxCacheSize) {
                cache.current.delete(cache.current.keys().next().value)
            }
            cache.current.set(queryNormalized, d.products)

            console.log("CACHE MISS")

            setIsOpen(true)
            setStatus("success")
            setResults(d.products)
            setActiveIndex(-1)
        }).catch(err => {
            if (err.name !== "AbortError") {
                setStatus("error")
            }
        })

        return () => controller.abort()

    }, [debouncedQuery])

    return {
        query,
        setQuery,
        results,
        isOpen,
        setIsOpen,
        activeIndex,
        setActiveIndex,
        handleKeyDown,
        handleInputChange,
        wrapperRef,
        status
    }
}