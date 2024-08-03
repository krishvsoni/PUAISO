import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        
        <a href="https://paruluniversity.ac.in" target="_blank">
          <img src="https://digitalbighit.com/wp-content/uploads/2022/06/portfolio-01-2048x1908.png" className="logo pu" alt="pu" />
        </a>

        <a href="https://puaisociety-thepuaisocietys-projects.vercel.app/" target="_blank">
          <img src="https://puaisociety-thepuaisocietys-projects.vercel.app/assets/brain-3doaVnYa.png" className="logo puaiso" alt="puaiso" />
        </a>
      </div>
      <h1>Welcome To The PUAISO</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          click me  {count}
        </button>
        <p>

        </p>
      </div>
      <p className="read-the-docs">
        Will Launch Sooon 👾
      </p>
    </>
  )
}

export default App
