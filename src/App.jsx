import { useState } from "react"
import BigCard from "./Components/BigCard"
import SmallCard from "./Components/SmallCard";
function App() {
  const[selectedcolour,setcolouR]=useState('')
  let colour =["pink","red","Blue","Orange"]

  return (
    <>
    <div className="bg-amber-400 max-w-[55rem] h-[5rem] flex justify-center m-auto mt-5  items-center">
      <p className=" text-2xl text-center">Colour Switcher</p>
    </div>

    <div className="flex justify-center items-center">
      {colour.map((elem)=>{
      return(
          <BigCard key={elem} name={elem} setcolouR={setcolouR} />
      )
    })}
    </div>
    
    <SmallCard  colours={selectedcolour} name={colour} />
   </>
  )
}

export default App
