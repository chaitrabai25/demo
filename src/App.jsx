// function Header(){
//     return(
//     <>
//     <h1>this is header</h1>
   
//     </>
      
//     );
// }

// function Nav(){
//     return(
//     <>
//     <h1>this is an nav Page</h1>
//     <h2>Hi Bhavya</h2>
//     </>
      
//     );
// }
// function Body(){
//     return(
//     <>
//     <h1>this is an About Page</h1>
//     <h2>Hi Bhavya</h2>
//     </>
      
//     );
// }
// function Footer(){
//     return(
//     <>
//     <h1>this is an About Page</h1>
//     <h2>Hi Bhavya</h2>
//     </>
      
//     );
// }
// export{Header,Nav,Body,Footer};
import {Routes,Route} from 'react-router-dom'
import Home from'./home.jsx'
import About from'./About.jsx'
import Placement from'./Placement.jsx'
import Contact from'./contact.jsx'
import Navbar from'./Navbar.jsx'
function App(){
    return(
        <div>
        <Navbar/>
            <Routes>
                <Route path='/' element={<Home/>}></Route>
                <Route path='/contact' element={<Contact/>}></Route>
                <Route path='/About' element={<About/>}></Route>
                <Route path='/placement' element={<Placement/>}></Route>
            </Routes>
        
    </div>
    );
    
}
export default App;