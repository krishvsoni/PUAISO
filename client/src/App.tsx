import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://puaisociety-thepuaisocietys-projects.vercel.app/" target="_blank">
          <img src="https://puaisociety-thepuaisocietys-projects.vercel.app/assets/brain-3doaVnYa.png" className="logo" alt="puaiso" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src="https://logowik.com/content/uploads/images/parul-university9542.jpg" className="logo react" alt="pu" />
        </a>
      </div>
      <h1>Welcome To The PUAISO</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          click me  {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Will Launch Sooon
      </p>
    </>
  )
}

export default App
