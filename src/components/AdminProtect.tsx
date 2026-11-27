// import { Navigate, Outlet } from "react-router-dom";
// import { useAppSelector } from "../hooks/useRedux";

// const AdminProtect = ()=> {
// const {role} =  useAppSelector((state)=> state.auth)

// return role === "admin" ? <Outlet/> : <Navigate to="/"/> 
// }

// export default AdminProtect;



// AdminProtect.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../hooks/useRedux";

const AdminProtect = () => {
  const { role, isAuthChecking } = useAppSelector((state) => state.auth);

  if (isAuthChecking) return null; // parent already shows the loader

  return role === "admin" ? <Outlet /> : <Navigate to="/" replace />;
};
export default AdminProtect;
// Only admin can access the childrens pr oulets