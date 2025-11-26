// import React from "react";

// const Child = ({ onClick }) => {
//   console.log("Child rendered");
//   return <button onClick={onClick}>Child Increment</button>;
// };

// export default Child;


import React from "react";

const Child = React.memo(({ onClick }) => {
  console.log("Child rendered");
  return <button onClick={onClick}>Child Increment</button>;
});

export default Child;

