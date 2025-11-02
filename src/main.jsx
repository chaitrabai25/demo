//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'

import FocusInput from "./Useref"
createRoot(document.getElementById('root')).render(
 
    <BrowserRouter>
    <FocusInput/>
    </BrowserRouter>
   
)

