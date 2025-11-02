import {NavLink} from 'react-router-dom'

function Navbar(){
    return(
        <div>
            <ul>
                <NavLink to='/'><li>Home</li></NavLink>
                <NavLink to='/About'><li>About</li></NavLink>
                <NavLink to='/Placement'><li>Placement</li></NavLink>
                <NavLink to='/contact'><li>Contact</li></NavLink>
            </ul>
        </div>
    )
}
export default Navbar;