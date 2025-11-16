//import logo from './logo.svg';
import './App.css';

import Navbar from './Navbar';

//import 'bootstrap/dist/css/bootstrap.min.css'

//pages
import Home from "./Pages/Home"
import Janiya from "./Pages/Janiya"
import Jayla from "./Pages/Jayla"
import Khadija from "./Pages/Khadija"
import Wisdom from "./Pages/Wisdom"
import Tyler from "./Pages/Tyler"

function App() {
  let component
  switch (window.location.pathname) {
    case "/":
      component = <Home />
      break
    case "/Janiya":
      component = <Janiya />
      break
    case "/Jayla":
      component = <Jayla />
      break
    case "/Khadija":
      component = <Khadija />
      break
    case "/Wisdom":
      component = <Wisdom />
      break
    case "/Tyler":
      component = <Tyler />
      break
  }
  return (
    /*<div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="rise logo" />
      </header>
      <Navbar></Navbar>

    </div>*/
    <>
    <Navbar />
    <div className = "container">{component}</div>
    </>
  );
}

export default App;