import { Link, Route, Routes } from "react-router-dom"
import Products from "./components/Bai01/Products"
import Students from "./components/Bai02/Students"
import Student3 from "./components/Bai03/Student"
import Student4 from "./components/Bai04/Student"
import Login from "./components/Bai05/Login"
import PrivateRouter from "./components/Bai05/PrivateRouter"
import Account from "./components/Bai05/Account"
import Login6 from "./components/Bai06/Login6"
import Account6 from "./components/Bai06/Account6"


function App() {
  return (
    <>
      <Products />
      <Students />
      <Student3 />
      <Student4 />

       <nav>
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRouter />}>
          <Route path="/account" element={<Account />} />
        </Route>
      </Routes> 

      <Routes>
        <Route path="/login" element={<Login6/>} />
        <Route path="/account6" element={<Account6 />} />
      </Routes>
    </>
  )
}

export default App
