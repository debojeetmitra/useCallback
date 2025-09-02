import React from 'react'

const ChildComponent = React.memo(
    (props) => {

    console.log("Child component re-render again");
    
  return (
    <button onClick={props.handleClick}>
      {props.buttonName}
    </button>
  )
}
)


export default ChildComponent

//React.memo => wrap -> component -> component re-render tabhi hoga jab props 
//change hoga nahi toh re-render nahi hoga


//if ur sending a function , then react.memo wont be able to save you
// from re-render
