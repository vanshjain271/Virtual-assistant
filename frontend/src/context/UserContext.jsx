// frontend/src/context/UserContext.jsx
import React, { createContext, useEffect, useState } from "react";
import { API } from "../api/axios"; // import the axios instance we just created

export const userDataContext = createContext();

function UserContext({ children }) {
  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // get current logged-in user from backend
  const handleCurrentUser = async () => {
    try {
      const result = await API.get("/user/current"); // /api/user/current
      setUserData(result.data);
      console.log("Current user:", result.data);
    } catch (error) {
      console.log("Error fetching current user", error);
    }
  };

  // call your assistant endpoint
  const getGeminiResponse = async (command) => {
    try {
      const result = await API.post("/user/asktoassistant", { command });
      return result.data;
    } catch (error) {
      console.log("Error calling assistant:", error);
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
    getGeminiResponse,
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
