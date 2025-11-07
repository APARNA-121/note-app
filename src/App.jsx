
import { useState } from 'react'
import './App.css'

function App() {

   const [note,setNote] = useState("")
   const [allNotes,setAllNotes] = useState([])

  console.log(allNotes);
  

   const handleAddNotes =()=>{
    if(!note){
      alert("Please Enter a Note !!!")
    }else{
      setAllNotes([...allNotes,{id:Date.now(),note}])
    }
    setNote("")
   }

const handleRemoveNote = (id)=>{
  setAllNotes(allNotes?.filter(item=>item.id!=id))
}

  return (
    <div className='container my-5' style={{backgroundColor:'black'}}>
     <h2 className='my-5 pt-5 text-light'> Notes App </h2>
     <div style={{backgroundColor:'orange'}} className='my-5 p-5 d-flex justify-content-center align-items-center border rounded shadow '>
      <input value={note} onChange={e=>setNote(e.target.value)} type="text" className='form-control w-50' placeholder='Enter a Note' />
      <button onClick={handleAddNotes} className='btn btn-dark ms-5'>Add</button>
     </div>
     {/* list */}
     <ul className='list-group pt-5 pb-5'>
      {allNotes?.map(item => (
        <li key={item?.id} className='list-group-item'>{item?.note}
        <button className='btn text-danger' onClick={()=>handleRemoveNote(item?.id)}><i className="fa-solid fa-trash"></i></button></li>
      ))}
      
     </ul>
    </div>
  )
}

export default App
