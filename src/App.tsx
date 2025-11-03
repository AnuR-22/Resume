import { Route, Routes } from "react-router-dom";
import { Container } from "@mui/material";
import "./App.css";
import ResumeContainer from "./Components/ResumeContainer";

function App() {
  return (
    <Container maxWidth="lg">
      <Routes>
        <Route path="/" element={<ResumeContainer />}></Route>
      </Routes>
    </Container>
  );
}

export default App;
