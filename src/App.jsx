// import React from 'react'

// const App = () => {
//   return (
//     <div>
//       <h1>hello world </h1>
//       <h1>hello world </h1>
//       <h1>hello world </h1>
//       <h1>hello world </h1>





//     </div>
//   )
// }

// export default App






import React from 'react'
import "./App.css"
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import NavBar from './components/NavBar'
const App = () => {
  return (
    <div>
      {/* <h1 style={{
        color: "red", fontSize: 90,
        backgroundColor: "blue",
      }}>this is react and css  </h1>
      <div style={{
        height: 200,
        width: 200,
        backgroundColor: "yellowgreen"
      }}>

      </div> */}


{/* <h1>hello</h1> */}

{/* <HomePage/> */}

<NavBar/>
<AboutPage/>

    </div>
  )
}

export default App
