import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

export default function ErrorPage() {
  return (
    <div className="status-box">
      <p className="status-code">404</p>
      <h1 className="status-title">Page Not Found</h1>
      <p className="status-text">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to="/" className="page-link-btn">
        Go Home
      </Link>
    </div>
  );
}

// import React from "react";
// import { NavLink } from "react-router-dom";
// import "./Pages.css";

// export default function ErrorPage() {
//   return (
//     <>
//       <section id="error-page">
//         <div className=" content">
//           <h2 className="header">404</h2>
//           <h4>Sorry! Page not found</h4>
//           <p>
//             Oops! It seems like the page you're trying to access doesn't exist.
//             If you believe there's an issue, feel free to report it, and we'll
//             look into it.
//           </p>
//           <div className="btns">
//             <NavLink to="/home">return home</NavLink>
//             <NavLink to="/contact">report problem</NavLink>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
