import { useState } from "react"

export default function Player (){
    const [run, setRun] = useState(0);
    const [sixes, setSixes] = useState(0)

    const handleSingle = ()=>{
        const updatedRun = run+1;
        setRun(updatedRun) 
    }
    const handleSix = ()=>{
        const updatedRun = run + 6;
        const updatedSixes = sixes + 1
        setSixes(updatedSixes)
        setRun(updatedRun)
    }
    return(
        <div>
            <h3>Batsman </h3>
            {
                run > 50 && <p> Your score is 50</p>
            }
            <h1>Score: {run}</h1>
            <p>Six: {sixes}</p>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleSix}>Six</button>
            <button>Four</button>
        </div>
    )
 }