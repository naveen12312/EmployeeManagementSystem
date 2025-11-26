
import './App.css';
import AddEmployee from './components/AddEmployee';
import Footer from './components/Footer';
import Header from './components/Header';
import "./components/Listofemployees"
import Listofemployees from './components/Listofemployees';
import {BrowserRouter,Routes,Route} from 'react-router-dom';



function App() {
  return (
    <div className="App">
      <BrowserRouter>
       <Header/>
      <Routes>
        <Route path="/" element={<Listofemployees/>}></Route>
        <Route path="/employees" element={<Listofemployees/>}></Route>
        <Route path="/addemployee" element={<AddEmployee/>}/>
        <Route path="/employees/updateemployee/:id" element={<AddEmployee/>}/>

      </Routes>
   
   <Footer/>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
