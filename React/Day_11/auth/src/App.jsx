
import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import Login from './components/Login'

const App = () => {
return (<>
<Routes>
    <Route path="/" element={<Register/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
</Routes>

</>)
}

export default App
