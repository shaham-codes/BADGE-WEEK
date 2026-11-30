import { useState, useEffect } from 'react'

function App() {

  const [sec, setSec] = useState(0)
  const [run, setRun] = useState(false)

  useEffect(() => {

    let time
    if (run) {
      time = setInterval(() => {
        setSec(prev => prev + 1)
      }, 1000)
    }

    return () => clearInterval(time)

  }, [run])


  const start = () => {
    setRun(true)
  }

  const stop = () => {
    setRun(false)
  }

  const reset = () => {
    setRun(false)
    setSec(0)
  }


  const h = Math.floor(sec / 3600)
  const min = Math.floor((sec % 3600) / 60)
  const se = sec % 60


  return (
    <div>
  

      <h2>{String(h).padStart(2, '0')}:{String(min).padStart(2, '0')}:{String(se).padStart(2, '0')}</h2>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>

    </div>
  )
}

export default App

