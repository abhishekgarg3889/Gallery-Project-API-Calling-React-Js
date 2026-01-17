import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
const App = () => {

  const [userdata, setUserdata] = useState([])
  const [index, setIndex] = useState(1)
  const getData = async () => {
    const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setUserdata(response.data);
  }
  useEffect (function() {
getData()
  }, [index])
  let printUserData =<h1 className='text-gray-400 absolute top-1/2 left-1/2 -translate-x-0.5 -translate-y-0.5'>loading..</h1>
  if(userdata.length>0) {
    printUserData = userdata.map(function(elem, index) {
return <div>
 <Card elem= {elem} />
</div>
    } )
  }
  return (
    <div className='bg-black h-screen overflow-auto p-5 text-white'>

 <div className='flex flex-wrap gap-5'> 
   {printUserData}
   </div>
<div className='flex justify-center items-center gap-6 p-4'>
  <button className='bg-amber-400 text-black rounded cursor-pointer active:scale-95 px-4 py-2'
    onClick= {()=> {
      if (index>1) {
     setIndex(index-1)
     setUserdata([])
    }
  }}>
     Prev 
      </button>
      <h4>Page {index}</h4>
  <button className='bg-amber-400 text-black rounded cursor-pointer active:scale-95 px-4 py-2'
  onClick= {()=> {
        setIndex(index+1)
        setUserdata([])
    }}
  >
     Next 
     </button>
</div>
  </div>
  )
}

export default App