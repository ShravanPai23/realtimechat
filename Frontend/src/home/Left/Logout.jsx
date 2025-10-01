// import React, { useState } from "react";
// import { RiLogoutBoxLine } from "react-icons/ri";
// import axios from "axios";
// import Cookies from "js-cookie";

// const Logout = () => {
//   const [loading, setloading] = useState(false);
//   const handleLogout = async () => {
//     setloading(true);
//     try {
//       const res = await axios.post("http://localhost:5000/user/logout");
//       localStorage.removeItem("ChatApp");
//       Cookies.remove("jwt");
//       setloading(false);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <div className="w-[1%] bg-gray-800 text-white flex flex-col justify-end items-center h-screen pl-5 pr-3 pb-5">
//       <button>
//         <RiLogoutBoxLine
//           size={24}
//           className="cursor-pointer hover:text-red-400"
//           onClick={handleLogout}
//         />
//       </button>
//     </div>
//   );
// };

// export default Logout;
import React, { useState } from "react";
import { RiLogoutBoxLine } from "react-icons/ri";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom"; // 👈 import this

const Logout = () => {
  const [loading, setloading] = useState(false);
  const navigate = useNavigate(); // 👈 hook for redirect

  const handleLogout = async () => {
    setloading(true);
    try {
      await axios.post("http://localhost:5000/user/logout");

      localStorage.removeItem("ChatApp");
      Cookies.remove("jwt");
      setloading(false);

      navigate("/login"); // 👈 redirect to login
    } catch (error) {
      console.log(error);
      setloading(false);
    }
  };

  return (
    <div className="w-[1%] bg-gray-800 text-white flex flex-col justify-end items-center h-screen pl-5 pr-3 pb-5">
      <button>
        <RiLogoutBoxLine
          size={24}
          className="cursor-pointer hover:text-red-400"
          onClick={handleLogout}
        />
      </button>
    </div>
  );
};

export default Logout;
