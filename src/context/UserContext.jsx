// import { createContext, useContext } from "react";

// // Create Context
// export const UserContext = createContext();

// // Parent Component provides data
// function App() {
//     const [loading, setLoading] = useState(false)
//   return (
//     <UserContext.Provider value={{ name: "Femi", age: 25, loading, setLoading  }}>
//       <Profile />
//     </UserContext.Provider>);
// }
// // Child Component consumes it
// function Profile() {
//   const {name, age, loading, setLoading} = useContext(UserContext);
//   return (
//     <div>
//       <h2>Name: {name}</h2>
//       <p>Age: {age}</p>
//       <button onClick={()=> setLoading(true)}></button>
//       {loading}

//     </div>
//   );
// }

