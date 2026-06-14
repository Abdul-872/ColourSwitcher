import React from 'react'

function SmallCard({colours}) {

  return (
    <div style={{
      backgroundColor:colours
    }}  className=" h-22 w-20 m-auto mt-3 flex justify-center items-center">{colours}
      
    </div>
  )
}

export default SmallCard
