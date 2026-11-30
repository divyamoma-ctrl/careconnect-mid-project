// import { Navigate, Outlet } from "react-router-dom";
// import { useAppSelector } from "../hooks/useRedux";

// const AdminProtect = ()=> {
// const {role} =  useAppSelector((state)=> state.auth)

// return role === "admin" ? <Outlet/> : <Navigate to="/"/> 
// }

// export default AdminProtect;



// AdminProtect.tsx
// import { Navigate, Outlet } from "react-router-dom";
// import { useAppSelector } from "../hooks/useRedux";

// const AdminProtect = () => {
//   const { role, isAuthChecking } = useAppSelector((state) => state.auth);

//   if (isAuthChecking) return null; // parent already shows the loader

//   return role === "admin" ? <Outlet /> : <Navigate to="/" replace />;
// };
// export default AdminProtect;
// Only admin can access the childrens pr oulets



// import { Navigate } from "react-router-dom";
// import { useAppSelector } from "../hooks/useRedux";

// interface AdminProtectProps {
//   children: React.ReactNode;
// }

// const AdminProtect = ({ children }: AdminProtectProps) => {
//   const { role } = useAppSelector((state) => state.auth);

//   if (role !== "admin") {
//     return <Navigate to="/" replace />;
//   }

//   return <>{children}</>;
// };

// export default AdminProtect;






import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks/useRedux";

interface AdminProtectProps {
  children: React.ReactNode;
  allowCoordinator?: boolean;
}

const AdminProtect = ({
  children,
  allowCoordinator = false,
}: AdminProtectProps) => {
  const { role, isAuthChecking, isAuthenticate } = useAppSelector(
    (state) => state.auth
  );

  if (isAuthChecking) {
    return <div>Checking authentication...</div>;
  }

  if (!isAuthenticate) {
    return <Navigate to="/" replace />;
  }

  if (
    role !== "admin" &&
    !(allowCoordinator && role === "program_coordinator")
  ) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default AdminProtect;
