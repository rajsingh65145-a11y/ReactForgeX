import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
const [data, setdata] = useState([])

 const getdata =async() => {
  const respone= await axios.get('https://picsum.photos/v2/list')
  setdata(respone.data)
 }
  return (
    <div>
<button onClick={getdata}>Get data</button>
{data.map(function(elem,idx){
        return <h3>hello,{elem.author},{idx}</h3>
      })}
    </div>
  )
}

export default App
