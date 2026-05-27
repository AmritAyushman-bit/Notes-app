import React, { useState } from 'react'

const App = () => {
  const [text,setText]= useState("")
  const [destext,reText]=useState("");
   const[set,Arset]=useState([]);

  const submit=(e)=>{
    e.preventDefault();
      const copytask=[...set];
    copytask.push({text,destext});
  Arset(copytask);

  setText("")
    reText("")
  }
  const deletenote=()=>{
     const del=[...task]
     console.log(del)
  }
  return (
    <div className='flex'>
      <div className='  h-screen w-[50%] bg-black border-r-2 border-white'>
      <form  onSubmit={submit} className='flex flex-col py-5 gap-4'>
        <input onChange={(e)=>{
 setText(e.target.value)
        }} className='h-20 w-[90%] border-white border-2 border-solid text-white text-2xl rounded-xl p-2' type='txt' placeholder='Enter text here' value={text}/>
        <textarea onChange={(e)=>{
 reText(e.target.value)
        }} className='h-40 w-[90%] border-white border-2 border-solid text-white text-2xl rounded-xl p-2' type="text " placeholder='Write Description' value={destext}/>
     <button className='h-10 w-[90%] bg-white text-black font-bold text-2xl border-white cursor-pointer rounded-xl active:bg-gray-200'  >ADD</button>
      </form>
    </div>
    <div className=' h-screen w-[50%] bg-black py-4 flex overflow-auto flex-wrap' >
      {set.map((elem,idx)=>{
        return <div key={idx} className='bg-[url("https://static.vecteezy.com/system/resources/previews/009/384/616/non_2x/notebook-clipart-design-illustration-free-png.png")] bg-cover text-black h-60 w-45 rounded-2xl p-5 m-5 relative'>
          <h3 className=' absolute text-2xl font-bold top-2' >{elem.text}</h3>
          <p className='text-black text-lg pt-7 '>{elem.destext}</p>
          <button onClick={deletenote} className='h-5 w-5 rounded-full bg-red-500 text-white font-bold text-xs absolute top-2.5 right-2.5 cursor-pointer active:scale-1'>X</button>
        </div>
      })}
 </div>
    </div>
  )
}

export default App
