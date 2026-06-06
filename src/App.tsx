import { useState } from "react"
import Header from "./components/Header/Header"
import SetTime from "./components/setTime/SetTime"
import TimerPage from "./components/Timer/TimerPage"

export function App() {
  const [appear, setAppear] = useState(false)
  const [info, setInfo] = useState({title: "", time: ""})
  return (<>
    <Header />
    <SetTime appear={appear} setAppear={setAppear} info={info} setInfo={setInfo} />
    <TimerPage appear={appear} setAppear={setAppear} info={info} setInfo={setInfo} />
  </>)
}

export default App
