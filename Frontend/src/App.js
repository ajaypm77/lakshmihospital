
import { Route, Routes } from 'react-router-dom';
import Login from './Components/Login';
import Home from './Components/Home';
import Patients from './Components/Patients';
import Layout from "./Components/Layout"; // Import the new Layout

function App() {
  return (

    <Routes>
      {/* Parent Route with Layout */}
      <Route path="/" element={<Layout />} />
      {/* Child Routes */}
      <Route index element={<Login />} /> {/* Matches "/" */}
      <Route path='/home' element={<Home />} /> {/* Matches "/home" */}
      <Route path='/patients' element={<Patients />} />
    </Routes>

  );
}

export default App;
