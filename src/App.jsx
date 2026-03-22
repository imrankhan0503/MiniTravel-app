// import { useState } from "react"
// import Home from "./components/Home"
// import Places from "./components/Places"
// import Gallery from "./components/Gallery"
// import Navigation from "./components/Navigation"

// function App() {

//   const [currentPage, setCurrentPage] = useState(null)

//   return (

//     <div>

//       <Navigation setCurrentPage={setCurrentPage} />

//       {currentPage === null && (
//         <Home setCurrentPage={setCurrentPage} />
//       )}

//       {currentPage === "places" && (
//         <Places setCurrentPage={setCurrentPage} />
//       )}

//       {currentPage === "gallery" && (
//         <Gallery setCurrentPage={setCurrentPage} />
//       )}

//     </div>

//   )
// }

// export default App




import { useState } from "react";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import Places from "./components/Places";
import Gallery from "./components/Gallery";

function App() {
  const [currentPage, setCurrentPage] = useState(null);

  return (
    <div>
      <Navigation setCurrentPage={setCurrentPage} />
      {currentPage === null && <Home setCurrentPage={setCurrentPage} />}
      {currentPage === "places" && <Places setCurrentPage={setCurrentPage} />}
      {currentPage === "gallery" && <Gallery setCurrentPage={setCurrentPage} />}
    </div>
  );
}

export default App;