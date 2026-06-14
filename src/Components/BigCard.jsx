

function BigCard({name,setcolouR,func}) {
  function colourset(){
    setcolouR(name);
  }
 
  return (
    <>
    <div className="flex justify-center items-center">
    <div onClick={colourset} style={{backgroundColor:name}} className="h-25 w-20 bg-red-300 mt-2 ml-5 flex justify-center items-center" >
      {name}
    </div>
    </div>
    
    </>
  )
}

export default BigCard
