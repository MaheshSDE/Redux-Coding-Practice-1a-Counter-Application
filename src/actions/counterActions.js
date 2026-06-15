// Write the code here
export const increment = () => {
  return {
    type: 'INCREMENT',
    payload: {value: 1},
  }
}
export const decrement = () => {
  return {
    type: 'DECREMENT',
    payload: {value: 1},
  }
}
