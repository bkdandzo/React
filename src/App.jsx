import React, { Component, useState } from 'react'

const App = () => {
  //Create the state
  const [number, setNumber] = useState(0);

  const handleClick = () => {
    setNumber(number + 1);
  };

  
  return (
    <>
      <div className="grid place-items-center min-h-screen bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="bg-white/90 backdrop-blur p-12 rounded-2xl shadow-xl text-center">
          <h1 className="text-4xl font-bold text-gray-800">Number Increase</h1>
          <p className="mt-4 text-2xl text-gray-600">{number}</p>

          <button onClick={handleClick} className="border-2 bg-blue-300 h-12 w-40 rounded-lg">Click Me!</button>
        </div>
      </div>

    </>
  );

  /*class App extends Component {
    constructor () {
      super ();
      this.state = {
        number : 0
      }
    }
  
    // Updating the state
    handleClick = () => {
      this.setState({number : this.state.number + 1})
    }
  
    render (){
      return (
        <>
        <h1>{this.state.number}</h1>
        <button onClick={this.handleClick}>Click Me</button>
        </>
      )
    }
  }*/
}

export default App