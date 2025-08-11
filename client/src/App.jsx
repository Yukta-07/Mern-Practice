 import {BrowserRouter,Routes,Route} from "react-router-dom"
 import Home from "./pages/Home";
 import About from "./pages/About";
 import Contact from "./pages/Contact"; 
 import Register from "./pages/Register";
 import Login from "./pages/Login";
 import Service from "./pages/Service"
 import Error from "./pages/Error";
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.bundle.min';
import Navbar from "./component/navbar";
import AdminContacts from "./pages/AdminContacts";
import AdminUsers from "./pages/AdminUsers";
import AdminLayout from "./component/layouts/Admin-Layout";
import "./index.css";
import "./App.css";
import Footer from "./component/Footer";
import Logout from "./pages/Logout";
import AdminUpdate from "./pages/AdminUpdate";
 const App = () => {
  return(
    <>

    <BrowserRouter>
    <Navbar/>
    <Routes>
<Route path="/" element={<Home/>}/>
<Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
<Route path="/services" element={<Service/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/logout" element={<Logout/>}/>
<Route path="*" element={<Error/>}/>

<Route path="/admin" element={<AdminLayout/>}>
<Route path="users" element= {<AdminUsers/>}/>
<Route path="contacts" element= {<AdminContacts/>}/>
<Route path="users/:id/edit" element= {<AdminUpdate/>}/>
</Route>

    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
 }
 export default App;