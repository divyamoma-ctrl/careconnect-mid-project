
// import { Mail } from "lucide-react";
// import { NavLink } from "react-router-dom";

// const TopBar = () => {
//   return (
//     // <div className="hidden bg-black text-white md:block">
//     <div className="hidden bg-black text-white lg:block">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-sm">

//         {/* Left Side */}
//         <div className="flex items-center">

//           <NavLink
//             to="/emergency-help"
//             className="flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-1.5 font-semibold text-black transition hover:bg-yellow-300"
//           >
//             <span className="relative flex h-2.5 w-2.5">
//               <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>

//               <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600"></span>
//             </span>

//             Get Help Now
//           </NavLink>

//           <NavLink
//             to="/contact"
//             className="ml-6 flex items-center gap-1.5 hover:text-blue-400"
//           >
//             Contact Us
//             <Mail size={15} strokeWidth={1.5} />
//           </NavLink>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default TopBar;






import { ArrowUpRight, Mail } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const TopBar = () => {
  const { isAuthenticate, user, role } = useAppSelector(
    (state) => state.auth
  );

  return (
    <div className="hidden bg-black text-white lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-sm">

        {/* Left Side */}
        <div className="flex items-center">

          <NavLink
            to="/emergency-help"
            className="flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-1.5 font-semibold text-black transition hover:bg-yellow-300"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600"></span>
            </span>

            Get Help Now
          </NavLink>

          <NavLink
            to="/contact"
            className="ml-6 flex items-center gap-1.5 hover:text-blue-400"
          >
            Contact Us
            <Mail size={15} strokeWidth={1.5} />
          </NavLink>
        </div>

       {/* Right Side - Logged In User */}

{isAuthenticate && user && (
  <NavLink
    to={
      role === "admin" ||
      role === "program_coordinator" ||
      role === "volunteer"
        ? "/admin/dashboard"
        : "/user-dashboard"
    }
    className="group flex items-center gap-2 px-4 py-1.5 no-underline transition-all duration-300 hover:border-yellow-400"
  >
    {/* User Icon */}
   

    {/* User Name */}
    <div className="flex flex-col leading-tight">
      <span className="text-xs font-semibold text-white">
        Hello, {user.name}
      </span>

      <span className="text-[10px] text-gray-300">
        {role === "admin" ? "My Dashboard" : "My Account"}
      </span>
    </div>

    <ArrowUpRight
      size={15}
      className="text-yellow-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </NavLink>
)}

      </div>
    </div>
  );
};

export default TopBar;