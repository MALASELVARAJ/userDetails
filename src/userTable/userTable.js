import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserTable.scss";
import EditIcon from "@mui/icons-material/Edit";
import UseReducerExample from "../Hooks/useReducer";
import DeleteIcon from '@mui/icons-material/Delete';
import { CircularProgress } from "@mui/material";


const UserTable = ({ message }) => {
  const [users, setUsers] = useState([]);
   const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

    useEffect(() => {
    setLoading(true); 
    fetch("/formsData.json")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setUsers(data);
        else if (data) setUsers([data]);
        else setUsers([]);
      })
      .catch((err) => console.error("Error fetching JSON:", err))
      .finally(() => setLoading(false)); 
  }, []);


  const handleEdit = (user) => {
    navigate("/signup", { state: { userData: user, isEdit: true } });
  };

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const response = await fetch(`http://localhost:5000/delete-form/${userId}`, {
          method: "DELETE",
        });

        if (response.ok) {
          const data = await response.json();
          setUsers(data.data);
          alert("User deleted successfully!");
        } else {
          alert("Failed to delete user!");
        }
      } catch (err) {
        console.error("Error deleting user:", err);
        alert("An error occurred while deleting.");
      }
    }
  };


  // return (
  //   <div className="user-table-container">
  //     <button onClick={() => navigate("/signup")} className="add-user-btn">
  //       Add User Data
  //     </button>

  //     <h2>{message}</h2>

  //     <table>
  //       <thead>
  //         <tr>
  //           <th>ID</th>
  //           <th>First Name</th>
  //           <th>Last Name</th>
  //           <th>Email</th>
  //           <th>Password</th>
  //           <th>Phone</th>
  //           <th>Address</th>
  //           <th>Edit</th>
  //           <th>Delete</th>
  //         </tr>
  //       </thead>
  //       <tbody>
  //         {Array.isArray(users) && users.length > 0 ? (
  //           users.map((u, i) => (
  //             <tr key={i}>
  //               <td>{u.id}</td>
  //               <td>{u.firstname}</td>
  //               <td>{u.lastname}</td>
  //               <td>{u.email}</td>
  //               {/* <td>{u.password}</td> */}
  //               <td>****</td>

  //               <td>{u.phone}</td>
  //               <td>{u.address}</td>
  //               <td className="edit-icon-cell">
  //                 <EditIcon
  //                   onClick={() => handleEdit(u)}
  //                 />
  //               </td>
  //               <td className="delete-icon-cell">
  //                 <DeleteIcon onClick={() => handleDelete(u.id)} />
  //               </td>
  //             </tr>
  //           ))
  //         ) : (
  //           <tr>
  //             <td colSpan="8">No users found.</td>
  //           </tr>
  //         )}
  //       </tbody>
  //     </table>
  //     <div>
  //       <br></br>
  //       <br></br>
  //       <UseReducerExample />
  //     </div>
  //   </div>
  // );
   return (
    <div className="user-table-container">
      <button onClick={() => navigate("/signup")} className="add-user-btn">
        Add User Data
      </button>

      <h2>{message}</h2>

  
      {loading ? (
        <div className="loader-container">
          <CircularProgress />
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(users) && users.length > 0 ? (
              users.map((u, i) => (
                <tr key={i}>
                  <td>{u.id}</td>
                  <td>{u.firstname}</td>
                  <td>{u.lastname}</td>
                  <td>{u.email}</td>
                  <td>****</td>
                  <td>{u.phone}</td>
                  <td>{u.address}</td>
                  <td className="edit-icon-cell">
                    <EditIcon onClick={() => handleEdit(u)} />
                  </td>
                  <td className="delete-icon-cell">
                    <DeleteIcon onClick={() => handleDelete(u.id)} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: "30px" }}>
        <UseReducerExample />
      </div>
    </div>
  );
};


export default UserTable;
