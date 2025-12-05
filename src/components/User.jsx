import React from 'react'

const User = ({name = "name", age ="age", phone="phone No"}) => {

  // const submit = ()=>{
  //   alert("Click successful")
  // }

  return (
    <div className='p-3 bg-green-400 rounded'>
      <h1>{name }</h1>
      <h1>{age }</h1>
      <h1>{phone }</h1>
      <button onClick={()=> alert("button clicked")}>Click Me</button>
    </div>
  )
}

export default User
