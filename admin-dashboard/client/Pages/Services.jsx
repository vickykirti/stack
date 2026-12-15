import React, { useEffect, useState } from "react";
import "./Pages.css";

export default function Services() {
  const [services, setServices] = useState([]);

  const getServices = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/data/service", {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        setServices(Array.isArray(data) ? data : data.msg || []);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getServices();
  }, []);

  return (
    <section className="page-box">
      <header className="page-header">
        <h1 className="page-title">Services</h1>
        <p className="page-subtitle">
          Available offerings retrieved from the server.
        </p>
      </header>

      <div className="page-section">
        {services.length === 0 ? (
          <p>No services available right now.</p>
        ) : (
          services.map((item, index) => (
            <article className="service-item" key={item._id || index}>
              <h2>{item.service || item.title}</h2>
              <p>{item.description}</p>
              {item.price && <p>Price: {item.price}</p>}
              {item.provider && <p>Provider: {item.provider}</p>}
            </article>
          ))
        )}
      </div>
    </section>
  );
}

// import React, { useState } from "react";
// import { useAuth } from "../StateStoreManagement/StateStoreManagement";
// import "./Pages.css";

// export default function Services() {
//   const { services } = useAuth();
//   const [isService] = useState(true);
//   return (
//     <section className="section-services">
//       <div className="container">
//         <h1 className="main-heading">Services</h1>
//       </div>

//       <div className="container grid grid-four-cols">
//         {isService &&
//           Array.isArray(services) &&
//           services.map((element, i) => {
//             const { provider, price, service, description } = element;

//             return (
//               <div className="card" key={i}>
//                 <div className="card-img">
//                   <img
//                     src="../Peripherals.jpg"
//                     alt="Peripherals Image"
//                     width={200}
//                     height={200}
//                   />
//                 </div>
//                 <div className="card-details">
//                   <div className="grid grid-two-cols">
//                     <p>{provider}</p>
//                     <p>{price}</p>
//                   </div>
//                   <h2>{service}</h2>
//                   <p>{description}</p>
//                 </div>
//               </div>
//             );
//           })}
//       </div>
//     </section>
//   );
// }
