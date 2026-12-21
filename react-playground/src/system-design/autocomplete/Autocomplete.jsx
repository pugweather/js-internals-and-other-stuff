import { useState, useEffect } from "react"
import useAutocomplete from "./useAutocomplete"
import styles from "./Autocomplete.module.css"

export default function Autocomplete({ getData, limit }) {

    const [data, setData] = useState(null)

    const {debouncedQuery, setQuery} = useAutocomplete()

    const showDropdown = debouncedQuery.trim().length > 0

    useEffect(() => {
        async function getDataWrapper() {
            const data = await getData(debouncedQuery, limit)
            return data
        }
        getDataWrapper().then(d => setData(d.products))
    }, [debouncedQuery])

    return (
        <div>
            <div className={styles.wrapper}>
                <input type="text" onChange={(e) => setQuery(e.target.value)} />
                {
                    showDropdown && (
                        <ul className={styles.resultsWrapper}>
                            {data?.map(x => <li key={x.id} className={styles.resultItem}>{x.title}</li>)}
                        </ul>  
                    )
                }
            </div>
        </div>
    )
}