import useCounter from "./util/useCounter"


const Counter = () => {
  const {counter, increment, decrement, reset} = useCounter(0)
  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={increment} className='pr-10'>increase</button>
      <button onClick={decrement}>decrease</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}

export default Counter
