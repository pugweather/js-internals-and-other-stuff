// import StarWars from './questions/star-wars-demo/StarWars.jsx'
// import PostsListManual from './questions/posts-fetch/PostsListManual.jsx'
// import ServersHealth from "./servers-health/ServersHealth"
// import DebouncedSearch from "./questions/debounced-search/DebouncedSearch.jsx"
// import { CommentsSection } from "./questions/nested-comments/CommentsSection"
// import Form from "./content/mutli-step/Form"
// import Child from "./questions/state-management/Child"
// import { ContextReducer } from "./questions/state-management/ContextReducer"
// import BasicGrid from "./questions/basic-grid/BasicGrid"
// import Wordle from "./wordle/Wordle"
// import WordleV2 from "./questions/wordle-v2/WordleV2.jsx"
// import Matching from "./questions/matching/Matching.jsx"
// import SnakeGame from "./questions/snake/SnakeGame.jsx"
// import Otp from "./questions/otp/Otp.jsx"
// import ConnectFour from "./questions/connect-four/ConnectFour.jsx"
// import QueuedProgressBars from "./questions/queued-progress-bars/QueuedProgressBars.jsx"
// import Histogram from "./builds/histogram/Histogram.jsx"
// import Postings from "./builds/load-postings-scroll/Postings.jsx"
// import PostingsV2 from "./builds/load-postings-scroll-v2/PostingsV2.jsx"
// import ShoppingCart from "./builds/shopping-cart/ShoppingCart.js"
// import { houseColumns, userColumns} from "./builds/data-table/columns.js"
// import { users, houses } from "./builds/data-table/data.js"
// import DataTable from "./builds/data-table/DataTable"
// import Todo from "./builds/todo/Todo.jsx"
// import StarRating from "./builds/star-rating/StarRating.jsx"
// import NestedCheckboxes from "./builds/nested-checkboxes/NestedCheckboxes.jsx"
// import JobBoard from "./builds/job-board/JobBoard"
// import OptimisticTodo from "./builds/optimistic-update/OptimisticTodo.jsx"
import Autocomplete from "./system-design/autocomplete/Autocomplete.jsx"

const FETCH_LIMIT = 10
const MAX_CACHE_SIZE = 50
const MIN_CHARS = 3


// Swap the import above to work on a different question.
export default function App() {

  async function getSuggestions(query, limit, signal, minChars) {
    try {
      const response = await fetch(`https://dummyjson.com/products/search?limit=${limit}&q=${query}`, { signal })
      if (!response.ok) {
        throw new Error("Fetch failed")
      }
      const data = await response.json()
      return data
    } catch (err) {
      if (err.name === "AbortError") return
      console.log(err)
    }
  }

  function renderListItem(item) {
    return <span>{item.title}</span>
  }
 
  return (
    <div className="page">
      <Autocomplete getData={getSuggestions} limit={FETCH_LIMIT} maxCacheSize={MAX_CACHE_SIZE} renderListItem={renderListItem} minChars={MIN_CHARS} />
    </div>
    // <ContextReducer>
    //     <Child />
    // </ContextReducer>
  )
}
