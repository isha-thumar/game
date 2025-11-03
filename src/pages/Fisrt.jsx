import { useState } from 'react'



import { useNavigate } from 'react-router-dom'

function Fisrt() {
  const [data ,setData] =useState({
    one:"5+",
    two:"4w",
    three:"6+",
    four:"6x"

  })
  const navigate =useNavigate();
 const handelfunction=(type)=>{
  let result ="";
  switch (type) {
    case data.one:
       result = data.one
      break;
  case data.two:
       result = data.two
      break;
       case data.three:
       result = data.three
      break;
       case data.four:
       result = data.four
      break;
    default:
      break;
  }

 
  localStorage.setItem("data",result)
  navigate("/seco");
 }


  return (
    <>
     <div>
      <button type="button" onClick={()=> handelfunction(data.one)}>5+ </button>
       <button type="button" onClick={()=>handelfunction(data.two)}>4w</button>
        <button type="button" onClick={()=>handelfunction(data.three)}>6+</button>
         <button type="button" onClick={()=>handelfunction(data.four)}>6x</button>
     </div>
   
    </>
  )
}

export default Fisrt
