import React from 'react'
import HomePage from './header/Nav'
import FooterPage from './footer/Foot'
import FirstPage from './components/First'
import SecondPage from './components/Second'
import MasalaPage from './components/Masala'
import PicklePage from './components/Pickle'
import MurukkuPage from "./components/Murukku"
import ProbioticPage from "./components/Probiotic"
import RicePage from './components/Rice'
import LadduPage from './components/Laddu'
import SnacksPage from './components/Snack'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Practiseredux from './Practiseredux'
import CartPage from './components/Cartpage'
import Upload from './Uploadf'
import GetDelete from "./header/admidCreated"
import EditBox from "./header/Editfolder"
import Register from './Auth/Register'
import Login from './Auth/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Logout from './Auth/Logout'
import Form from './Auth/Validation'
const App = () => {
  return (
    <div>
      {/* <Practiseredux/> */}
      {/* <SweetsPage/> */}
      {/* <NavBar/> */}
      {/* <HomePage/> */}
      {/* <FirstPage/> */}
      {/* <SecondPage /> */}
      {/* <MasalaPage /> */}
      {/* <PicklePage /> */}
      {/* <MurukkuPage/> */}
      {/* <FooterPage/> */}
      {/* <Probiotic/> */}

      <BrowserRouter>
        <button onClick={() => localStorage.removeItem("token")}>`Logout</button>
        <HomePage />
        <Routes>
          <Route path='/' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/logout' element={<Logout/>}/>
          <Route path='/Valid' element={<Form/>}/>
          {/* <Route path='/zero' element={<HomePage />} /> */}
          <Route path='/home' element={
            <ProtectedRoute>
              <FirstPage />
            </ProtectedRoute>
          } />
          <Route path='/two' element={<SecondPage />} />
          <Route path='three' element={
            <ProtectedRoute>
              <SnacksPage />

            </ProtectedRoute>
          } />
          <Route path='ten' element={<MasalaPage />} />
          <Route path='/four' element={<PicklePage />} />
          <Route path='/five' element={<MurukkuPage />} />
          {/* <Route path='/six' element={<FooterPage />} /> */}
          <Route path='/seven' element={<ProbioticPage />} />
          <Route path='/eight' element={<RicePage />} />
          <Route path='/nine' element={<LadduPage />} />
          <Route path='/redux' element={<Practiseredux />} />
          <Route path='*' element={<h1>Not Found</h1>} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/demo' element={<Upload />} />
          <Route path='/demo2' element={<GetDelete />} />
          <Route path='/demo3/:id' element={< EditBox />} />
          
        </Routes>
        <FooterPage />
      </BrowserRouter>

    </div>
  )
}

export default App