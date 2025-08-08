// import { useEffect, useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router";
import { Posts } from "./pages/Posts";
import { Users } from "./pages/Users";

// function App() {

//   const [contador, setContador] = useState(0)

//   const mudarContador = () => {
//     const novoContador = contador + 1;
//     setContador(novoContador);
//   };

//   // const gerarTitulo = () => {
//   //   console.log("gerando título")
//   // };

//   const gerarTitulo = () => {
//     if (contador === 1) {
//       return <h1>React tá Díficil</h1>;
//     }
//     if (contador === 2) {
//       return <h1>React tá mais Fácil</h1>;
//   };
// };

//   useEffect(() => {
//     gerarTitulo();
//   }, [contador]);

//   return (
//     <div>
//       {gerarTitulo()}
//       <p>{contador}</p>
//       <button onClick={() => mudarContador()}>Clique Aqui</button>
//     </div>
//   );

// }
{/* <Users/> */}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/posts" element={<Posts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;