import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

  return (
    <>
      <section id="center">
        <h1>Count is {count}</h1>
        <div className="flex gap-4">
        <button
          type="button"
          className="counter"
          onClick={increment}
        >Increment
        </button>
        <button
          type="button"
          className="counter"
          onClick={decrement}
        >
          Decrement
        </button>
        </div>
      </section>
    </>
  )
}

export default App
