import { useState } from 'react'

function App() {
  const [color, setColor] = useState("yellow")

  return (
  <>
  <div className='bby' style={{backgroundColor:color}}>
  <div className='btn-container'>
    <button className='btn-red' onClick={()=>setColor("red")}>red</button>
    <button className='btn-blue' onClick={()=>setColor("blue")}>blue</button>
    <button className='btn-green' onClick={()=>setColor("green")}>green</button>
  </div>
  </div>

  </>
  )
}
  export default App 