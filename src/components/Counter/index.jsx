// Write the code here
import './index.css'
import {useSelector, useDispatch} from 'react-redux'
import {increment, decrement} from '../../actions/counterActions'

const Counter = () => {
  const count = useSelector(state => state.counter.count)
  const dispatch = useDispatch()

  const onIncrement = () => {
    dispatch(increment())
  }

  const onDecrement = () => {
    dispatch(decrement())
  }

  return (
    <div className="container">
      <h1 className="Heading">Counter</h1>
      <p className="para">{count}</p>
      <div className="buttonContainer">
        <button className="button" typ="button" onClick={onIncrement}>
          Increase
        </button>
        <button className="button" type="button" onClick={onDecrement}>
          Decrease
        </button>
      </div>
    </div>
  )
}
export default Counter
