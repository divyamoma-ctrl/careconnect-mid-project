// import { useEffect } from "react";
// import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
// import { getAdminUsersThunk } from "../../store/slice/userManangement.slice";

import UserTable from "../../components/UserTable";


// const UserManagement = () => {
//   const dispatch = useAppDispatch();

//   const { isLoading, isError, adminUsers, pagination } = useAppSelector(
//     (state) => state.userManagement,
//   );

//   useEffect(() => {
//     dispatch(
//       getAdminUsersThunk({
//         page: 1,
//         limit: 10,
//       }),
//     );
//   }, [dispatch]);

//   if (isLoading) {
//     return <p>Loading users...</p>;
//   }

//   if (isError) {
//     return <p>{isError}</p>;
//   }

//   return (
//     <div>
//       <h2>User Management</h2>

//       <p>Total Users: {pagination.totalItems}</p>

//       {adminUsers.map((user) => (
//         <div key={user.$id}>
//           <p>Name: {user.name}</p>
//           <p>Email: {user.email}</p>
//           <p>Phone: {user.phone}</p>
//           <p>Role: {user.role}</p>
//           <p>Status: {user.status ? "Active" : "Inactive"}</p>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default UserManagement;




const UserManagement = () => {
  return <UserTable />;
};

export default UserManagement;