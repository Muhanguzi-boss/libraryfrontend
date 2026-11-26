import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import LibraryHeader from "./components/LibraryHeader";
import LibraryFooter from "./components/LibraryFooter";
import LibraryMain from "./components/LibraryMain";
import Office from "./components/Office";
import OfficeList from "./components/OfficeList";
import LibraryLogin from "./components/LibraryLogin";
import { Route, Routes, useLocation } from "react-router";

function App() {
  const { pathname } = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<LibraryLogin />} />
        <Route path="/office" element={<Office />} />
        <Route path="/offices" element={<OfficeList />} />
        <Route path="/main" element={<LibraryMain />} />
      </Routes>
    </>
  );
}

export default App;
