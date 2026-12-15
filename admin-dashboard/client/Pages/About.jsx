import React from "react";
import "./Pages.css";

export default function About() {
  return (
    <section className="page-box">
      <header className="page-header">
        <h1 className="page-title">About Us</h1>
        <p className="page-subtitle">
          Overview of this application, its admin workspace, and how records are
          managed.
        </p>
      </header>

      <div className="page-section">
        <p>
          This project provides a straightforward interface for viewing
          services, submitting contact inquiries, and administering users and
          messages from one central panel.
        </p>
        <p>
          Authentication and role checks protect sensitive admin routes so only
          authorized accounts can review or update records.
        </p>
      </div>
    </section>
  );
}

// import React from "react";
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../StateStoreManagement/StateStoreManagement";
// import "./Pages.css";

// export default function About() {
//   const { user } = useAuth();

//   return (
//     <>
//       <main>
//         <section className="section-hero">
//           <div className="container grid grid-two-cols">
//             <div className="hero-content">
//               {`Hello, ${user.username} Welcome`}

//               <h1>Why Choose Us? </h1>
//               <p>
//                 Expertise: Our team consists of experienced IT professionals who
//                 are passionate about staying up-to-date with the latest industry
//                 trends.
//               </p>
//               <p>
//                 Customization: We understand that every business is unique.
//                 Thats why we create solutions that are tailored to your specific
//                 needs and goals.
//               </p>
//               <p>
//                 Customer-Centric Approach: We prioritize your satisfaction and
//                 provide top-notch support to address your IT concerns.
//               </p>
//               <p>
//                 Affordability: We offer competitive pricing without compromising
//                 on the quality of our services.
//               </p>
//               <p>
//                 Reliability: Count on us to be there when you need us. We're
//                 committed to ensuring your IT environment is reliable and
//                 available 24/7.
//               </p>
//               <div className="btn btn-group">
//                 <NavLink to="/contact">
//                   <button className="btn"> Connect Now</button>
//                 </NavLink>
//                 <button className="btn secondary-btn">learn more</button>
//               </div>
//             </div>
//             <div className="hero-image">
//               <img
//                 src="/images/about.png"
//                 alt="coding buddies "
//                 width="400"
//                 height="500"
//               />
//             </div>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }
