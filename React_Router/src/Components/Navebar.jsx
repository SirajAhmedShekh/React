import { NavLink } from "react-router-dom";


export const Navbar = () => {
    const links = [
        { path: "/", title: "Home" },
        { path: "/About", title: "About" },
        { path: "/Contact", title: "Contact" },
        // { path: "/Login", title: "Login" },
        { path: "*", title: "Page-404" },
    ];

    const defaultStyle = {
        textDecoration: "none",
        fontSize: "32px",
        textTransform:"capitalize",
        color:"teal"
    };

    const activeStyle = {
        textDecoration:"none",
        fontSize: "32px",
        textTransform: "capitalize",
        color:"tomato"
    };


     return (<>
        {/* this without navlink conscept we have to optamise the code.  */}
        {/* <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", width: "80%", margin: "auto", textDecoration: "none" }}>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Login</Link>
        </div> */}
        {/* something */}
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center"}}>
            {
                links.map((el,i) => (
                    <NavLink end style={({ isActive }) => 
                         isActive ? activeStyle : defaultStyle
                    } key={i} to={el.path} >
                        {el.title}
                    </NavLink>
                ))
            }
        </div>
    </>)
 
}