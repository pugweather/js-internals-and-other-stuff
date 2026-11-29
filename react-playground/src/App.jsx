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
import NestedCheckboxes from "./builds/nested-checkboxes/NestedCheckboxes.jsx"

// Swap the import above to work on a different question.
export default function App() {

  const checkboxesData = [
    {
      id: 1,
      name: 'Electronics',
      checked: false,
      children: [
        {
          id: 2,
          name: 'Mobile phones',
          checked: false,
          children: [
            {
              id: 3,
              name: 'iPhone',
              checked: false,
            },
            {
              id: 4,
              name: 'Android',
              checked: false,
            },
          ],
        },
        {
          id: 5,
          name: 'Laptops',
          checked: false,
          children: [
            {
              id: 6,
              name: 'MacBook',
              checked: false,
            },
            {
              id: 7,
              name: 'Surface Pro',
              checked: false,
            },
          ],
        },
      ],
    },
    {
      id: 8,
      name: 'Books',
      checked: false,
      children: [
        {
          id: 9,
          name: 'Fiction',
          checked: false,
        },
        {
          id: 10,
          name: 'Non-fiction',
          checked: false,
        },
      ],
    },
    {
      id: 11,
      name: 'Toys',
      checked: false,
    },
  ];

  return (
    <div className="page">
      <NestedCheckboxes data={checkboxesData} />
    </div>
    // <ContextReducer>
    //     <Child />
    // </ContextReducer>
  )
}