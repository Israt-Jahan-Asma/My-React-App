import Counter from './counter'
import Player from './player'
import './App.css'

function App() {
  function handleClick() {
    alert('I am clicked.')
  }
  const handleClick3 = () => {
    alert('clicked 3')

  }
  const handleClick5 = (num)=>{
 const newNum = num + 5;
 alert(newNum)
  }

  return (
    <>
<Counter></Counter>

      <h1>Vite + React</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2() {
        alert('I am clicked 2')
      }}>Click Me</button>
      <button onClick={handleClick3}> click 3</button>
      <button onClick={()=>handleClick5(5)}> click 5</button>


      <Player></Player>
    </>
  )
}

export default App
