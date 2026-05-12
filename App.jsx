import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>
        <ul>
          <li><a href="https://angular.io" target='_blank'>Angular</a></li>
          <li><a href="https://reactjs.org" target='_blank'>React</a></li>
          <li><a href="https://vitejs.dev" target='_blank'>Vite</a></li>
        </ul>
      </nav>

      <p>Contagem: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </>
  )
}

export default App
