import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="bg-red-400 flex justify-center">
      <h1 className="text-[20px] font-bold text-[20px] text-white p-[30px]">
      Hello world!
    </h1>
    </div>
    </>
  )
}

export default App
