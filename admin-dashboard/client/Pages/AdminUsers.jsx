import React, { useEffect, useState } from "react";
import { useAuth } from "../StateStoreManagement/StateStoreManagement";
import { Link } from "react-router-dom";
import "./Admin.css";

export default function AdminUsers() {
  const { authorizationToken } = useAuth();
  const [users, setUsers] = useState();

  const getUsersData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/admin", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        },
      );
      const data = await response.json();
      if (response.ok) {
        getUsersData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsersData();
  }, []);

  return (
    <section className="admin-page">
      <div className="admin-header">
        <h2>Admin Panel</h2>
      </div>

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Username:</th>
                <th>EmailId:</th>
                <th>Phone No:</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((data, index) => {
                return (
                  <tr key={index}>
                    <td>{data.username}</td>
                    <td>{data.email}</td>
                    <td>{data.phone}</td>
                    <td>
                      <Link
                        to={`/admin/${data._id}`}
                        className="admin-btn admin-btn-primary"
                      >
                        Edit
                      </Link>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        onClick={() => {
                          deleteUser(data._id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// import React, { useEffect, useState } from "react";
// import { useAuth } from "../StateStoreManagement/StateStoreManagement";
// import { Link } from "react-router-dom";

// export default function AdminUsers() {
//   const { authorizationToken } = useAuth();
//   const [users, setUsers] = useState();

//   // console.log(authorizationToken)
//   const getUsersData = async () => {
//     try {
//       const response = await fetch("http://localhost:5000/api/auth/admin", {
//         method: "GET",
//         headers: {
//           Authorization: authorizationToken,
//         },
//       });
//       const data = await response.json();
//       //console.log(`Users data ${data}`);
//       setUsers(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const deleteUser = async (id) => {
//     try {
//       const response = await fetch(
//         `http://localhost:5000/api/auth/delete/${id}`,
//         {
//           method: "DELETE",
//           headers: {
//             Authorization: authorizationToken,
//           },
//         }
//       );
//       const data = await response.json();
//       if (response.ok) {
//         getUsersData();
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getUsersData();
//   }, []);
//   return (
//     <>
//       <section>
//         <div>Admin Panel</div>
//         <div>
//           <table>
//             <thead>
//               <tr>
//                 <th>Username:</th>
//                 <th>EmailId:</th>
//                 <th>Phone No:</th>
//                 <th>Update</th>
//                 <th>Delete</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users?.map((data, index) => {
//                 return (
//                   <tr key={index}>
//                     <td>{data.username}</td>
//                     <td>{data.email}</td>
//                     <td>{data.phone}</td>
//                     <td>
//                       <button>
//                         <Link to={`/admin/${data._id}`}>Edit</Link>
//                       </button>
//                     </td>
//                     <td>
//                       <button
//                         onClick={() => {
//                           deleteUser(data._id);
//                         }}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </section>
//     </>
//   );
// }
