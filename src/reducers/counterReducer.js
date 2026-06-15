// Write the code here
const instialState = {count: 0}

const counterReducer = (state = instialState, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return {
        ...state,
        count: state.count + action.payload.value,
      }
    case 'DECREMENT':
      return {
        ...state,
        count: state.count - action.payload.value,
      }
    default:
      return state
  }
}

export default counterReducer
