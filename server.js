const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const dataFilePath = path.join(__dirname, "public", "formsData.json");

// ✅ POST: Save new user
app.post("/save-form", (req, res) => {
  const newData = req.body;
  let existingData = [];

  if (fs.existsSync(dataFilePath)) {
    const fileContent = fs.readFileSync(dataFilePath, "utf8");
    try {
      existingData = JSON.parse(fileContent);
      if (!Array.isArray(existingData)) existingData = [existingData];
    } catch {
      existingData = [];
    }
  }

  existingData.push(newData);
  fs.writeFileSync(dataFilePath, JSON.stringify(existingData, null, 2), "utf8");
  res.json({ message: "Data added successfully!", data: existingData });
});

// ✅ POST: Update user
app.post("/update-form", (req, res) => {
  const updatedData = req.body;

  if (!updatedData.id)
    return res.status(400).json({ message: "ID is required to update data" });

  if (!fs.existsSync(dataFilePath))
    return res.status(404).json({ message: "Data file not found" });

  const fileContent = fs.readFileSync(dataFilePath, "utf8");
  let existingData = [];

  try {
    existingData = JSON.parse(fileContent);
  } catch {
    return res.status(500).json({ message: "Error reading data file" });
  }

  const index = existingData.findIndex((item) => item.id === updatedData.id);
  if (index === -1)
    return res.status(404).json({ message: "User not found" });

  existingData[index] = updatedData;
  fs.writeFileSync(dataFilePath, JSON.stringify(existingData, null, 2), "utf8");

  res.json({ message: "User updated successfully!", data: existingData });
});

// ✅ DELETE: Remove user by ID
app.delete("/delete-form/:id", (req, res) => {
  const userId = req.params.id;

  if (!fs.existsSync(dataFilePath)) {
    return res.status(404).json({ message: "Data file not found" });
  }

  const fileContent = fs.readFileSync(dataFilePath, "utf8");
  let existingData = [];

  try {
    existingData = JSON.parse(fileContent);
  } catch {
    return res.status(500).json({ message: "Error reading data file" });
  }

  const filteredData = existingData.filter(
    (user) => String(user.id) !== String(userId)
  );

  fs.writeFileSync(dataFilePath, JSON.stringify(filteredData, null, 2), "utf8");

  res.json({ message: "User deleted successfully!", data: filteredData });
});

// ✅ GET: Fetch all users
app.get("/get-forms", (req, res) => {
  if (fs.existsSync(dataFilePath)) {
    const data = JSON.parse(fs.readFileSync(dataFilePath, "utf8"));
    res.json(data);
  } else {
    res.json([]);
  }
});

app.listen(5000, () =>
  console.log("✅ Server running on http://localhost:5000")
);
