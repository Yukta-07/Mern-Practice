
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
 const [user,setUser] = useState("")
 const [Services,setServices] = useState([])
 const authorizationToken = `Bearer ${token}`;
 const [isLoading , setIsLoading] = useState(true);

  const storeTokenInLS = (serverToken) => {
    setToken(serverToken);
    return localStorage.setItem("token", serverToken);
   
  };

    let isLoggedIn = !!token;
  
  const LogoutUser = () => {
  setToken(null);
  return localStorage.removeItem('token');
  };

//   jwt authentication 
const userAuthentication = async() => {
  if (!token) {
    console.log("No token found");
    return;
}

console.log("Token:", token);
    try {
      setIsLoading(true);
        const response = await fetch("http://localhost:5000/api/auth/user" , {
            
                method:"GET",
                headers:{
                    Authorization:authorizationToken,
                },
            
        })
        console.log("Response status:", response.status);

if(response.ok) {
    const data = await response.json();
    console.log("Full response data:", data); // Log the entire response
    console.log("User data:", data.userData); // Check userData
    setUser(data.userData);
    setIsLoading(false);
  } else {
    const errorBody = await response.text(); // Read response body if not ok
    console.error("Failed to fetch user data:", errorBody);
}
    } catch (error) {
        console.log("Error fetching user data",error);
    }
}

const getServices = async() => {
  try {
    const response = await fetch("http://localhost:5000/api/data/service", {
      method:"GET",
    });
    if(response.ok) {
      const data = await response.json();
      console.log(data.message);
      setServices(data.message);
    }
  } catch (error) {
    console.log(`error ${error}`)
  }

}

useEffect(() => {
  getServices();
    userAuthentication();
},[]
)
  return (
    <AuthContext.Provider value={{storeTokenInLS, isLoggedIn, LogoutUser , user, Services, authorizationToken,isLoading}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  
  if (!authContextValue) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return authContextValue; 
};
