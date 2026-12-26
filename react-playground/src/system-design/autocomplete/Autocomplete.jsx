import { useState, useEffect } from "react"
import useAutocomplete from "./useAutocomplete"
import styles from "./Autocomplete.module.css"

export default function Autocomplete({ getData, limit, maxCacheSize, renderListItem, minChars }) {

    const {query, setQuery, results, isOpen, setIsOpen, activeIndex, setActiveIndex, handleKeyDown, handleInputChange, wrapperRef, status} = useAutocomplete(getData, limit, maxCacheSize, minChars)

    const showDropdown = query.trim().length > 0 && isOpen && status !== "idle"

    return (
        <div>
            <div className={styles.wrapper} ref={wrapperRef}>
                <input type="text" onChange={handleInputChange} value={query} onKeyDown={handleKeyDown} onFocus={() => setIsOpen(true)} autoFocus />
                {
                    showDropdown && (
                        <ul className={styles.resultsWrapper}>
                            {status === "loading" && <li className={styles.resultItem}>loading...</li>}
                            {status === "error" && <li className={styles.resultItem}>Something went wrong</li>}
                            {status === "success" && results.length === 0 && <li className={styles.resultItem}>No results to show</li>}
                            {status === "success" &&
                                results.map((item, idx) => {
                                    return (
                                        <li key={item.id} className={`${styles.resultItem} ${idx === activeIndex ? styles.active : ''}`}>
                                            {renderListItem(item)}
                                        </li>
                                    )
                                })
                            }
                        </ul>  
                    )
                }
            </div>
        </div>
    )
}