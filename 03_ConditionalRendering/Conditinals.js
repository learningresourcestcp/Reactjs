export default function Conditionals() {
  const isAdmin = false;

  // ifelse
  // ternary

  //   if (isAdmin === true) {
  //     return (
  //       <div className="vh-100 bg-secondary d-flex align-items-center justify-content-center">
  //         <h1>Admin Dashboard</h1>
  //       </div>
  //     );
  //   } else {
  //     return (
  //       <div className="vh-100 bg-primary d-flex align-items-center justify-content-center">
  //         <h1 className="text-white">User Dashboard</h1>
  //       </div>
  //     );
  //   }

  // condition===true? return True Components : Falsy Component

  return isAdmin === true ? (
    <div className="vh-100 bg-secondary d-flex align-items-center justify-content-center">
      <h1>Admin Dashboard</h1>
    </div>
  ) : (
    <div className="vh-100 bg-primary d-flex align-items-center justify-content-center">
      <h1 className="text-white">User Dashboard</h1>
    </div>
  );
}


// if(plan==="pro"){
//     // list render
// }else if(plan ==="ultra"){
//     // render ultra list 
// }else if (plan == 'busi'){
//     business list
// }else{
//     freee user list
// }