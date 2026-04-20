import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from '../Redux/Counterslice'

const CounterApp = () => {
  const count = useSelector(state => state.counter)
  const dispatch = useDispatch()
 
  return (
    <div style={{textAlign:"center"}}>
       <h1>Counter App</h1>
       <h2>{count.value}</h2>
       

       <br />

       <button onClick={() => dispatch(increment())}>Increment</button>
       <button onClick={() => dispatch(decrement())}>Decrement</button>
       <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}

export default CounterApp;

