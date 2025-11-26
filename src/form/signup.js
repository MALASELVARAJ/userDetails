import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./signup.scss";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from "@mui/material";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();


  const editUserData = location.state?.userData || null;
  const isEditMode = location.state?.isEdit || false;

  const initialData = {
    id: "",
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  }

  const [data, setData] = useState({
    ...initialData
  })

  useEffect(() => {
    if (isEditMode && editUserData) {
      setData(editUserData);
    } else {
      generateAutoId();
    }
  }, [isEditMode, editUserData]);


  const generateAutoId = async () => {
    try {
      const res = await fetch("/formsData.json");
      const existingData = await res.json();

      if (Array.isArray(existingData) && existingData.length > 0) {
        const maxId = Math.max(...existingData.map((u) => u.id || 10000));
        setData((prev) => ({ ...prev, id: maxId + 1 }));
      } else {
        setData((prev) => ({ ...prev, id: 10001 }));
      }
    } catch (err) {
      console.error("Error reading formsData.json:", err);
      setData((prev) => ({ ...prev, id: 10001 }));
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  
  const [openModal, setOpenModal] = useState(false);

   const handleClose = () => {
    setOpenModal(false);
    navigate("/usertable"); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isEditMode
        ? "http://localhost:5000/update-form"
        : "http://localhost:5000/save-form";

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // if (response.ok) {
      //   toast.success(isEditMode ? " User updated successfully!" : " User added successfully!", {
      //     position: "top-center",
      //     autoClose: 2000,
      //   });
      //   setTimeout(() => navigate("/usertable"), 2000);
      // } else {
      //   toast.error(" Failed to save data!", {
      //     position: "top-center",
      //     autoClose: 2000,
      //   });
      // }

      if (response.ok) {
        setOpenModal(true);
      } else {
        alert("Failed to save data!");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server not running! Please start your Node server.");
    }
  };

  return (
    <div className="signup-container">
      <button onClick={() => navigate("/usertable")} className="view-user-btn">
        View User Table
      </button>

      <form onSubmit={handleSubmit}>

        <h2>{isEditMode ? "Edit User" : "Signup Form"}</h2>
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="firstname"
            value={data.firstname}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            name="lastname"
            value={data.lastname}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={data.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="number"
            name="phone"
            value={data.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            name="address"
            value={data.address}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="button-container">
          <button type="submit" className="submit-btn">Submit</button>
        </div>
      </form>
     
       <Dialog
        open={openModal}
        // This ensures clicking outside or ESC will NOT close it
        onClose={(event, reason) => {
          if (reason === "backdropClick" || reason === "escapeKeyDown") {
            return; // 🚫 block closing
          }
        }}
      >
        <DialogTitle>
          {isEditMode ? "User Updated" : "User Added"}
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            {isEditMode
              ? "User updated successfully!"
              : "User added successfully!"}
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default Signup;
