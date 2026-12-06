import { Route, Routes } from "react-router"
import Home from "./pages/home"
import Snippets from "./pages/Snippets"

const App = () => {
  return (
    <Routes>
      <Route index element={<Home/>} />
      <Route path="snippets" element={<Snippets />} />
    </Routes>
  )
}

export default App
