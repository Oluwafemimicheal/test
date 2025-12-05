import {useState} from "react"
 

const Toggle = () => {
    const [input, setInput] = useState('')
    console.log(input)

    const handleSubmit = (e)=>{
        e.preventDefault()  
    }

    const handleChange = (e)=>{
        const {value} = e.target
        setInput(value)
    }

  return (
    <form onSubmit={handleSubmit}>
        <input type="text" value={input}
         name="firstname" onChange={handleChange} placeholder="Enter your name" />
        <button type="submit">Submit</button>
    </form>
  )
}


export default Toggle
