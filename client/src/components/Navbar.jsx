// import { useContext } from "react";
// import { Link } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext.js";
// import "../stylesheets/Navbar.css";

// const Navbar = () => {
//   const { user, logout, loading } = useContext(AuthContext);

//   if (loading) return null;

//   const getDashboardLink = () => {
//     if (!user) return null;

//     if (user.role === "ADMIN") return "/admin";
//     if (user.role === "OWNER") return "/owner";

//     return null; // NORMAL users have no dashboard
//   };

//   const dashboardLink = getDashboardLink();

//   return (
//     <nav className="navbar">
//       <Link className="nav-logo" to="/">StoreRating</Link>

//       <div className="nav-links">

//         <Link to="/stores">Stores</Link>

//         {/* Show Dashboard only for Admin + Owner */}
//         {dashboardLink && (
//           <Link to={dashboardLink}>Dashboard</Link>
//         )}

//         {/* Guest Links */}
//         {!user && (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/signup">Signup</Link>
//           </>
//         )}

//         {/* Logged-in user logout button */}
//         {user && (
//           <button className="btn-logout" onClick={logout}>Logout</button>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
