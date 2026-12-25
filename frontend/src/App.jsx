import ProtectedRoute from "./Components/ProtectedRoute";
import Trips from "./Pages/Trips";
import Home from "./Pages/Home"
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Account from "./Pages/Account";
import MainLayout from "./MainLayout";
import AboutUs from "./Pages/AboutUs";
import Admin from "./Pages/Admin";

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/de'
import Trip from "./Pages/Trip";

function App() {

  
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="de">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout></MainLayout>}>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/AboutUs" element={<AboutUs></AboutUs>}></Route>

            <Route element={<ProtectedRoute requiredPermissions={["User"]}></ProtectedRoute>}>
              <Route path="/trips" element={<Trips></Trips>}></Route>
              <Route path="/account" element={<Account></Account>}></Route>
              <Route path="/trip" element={<Trip></Trip>}></Route>
            </Route>


            <Route element={<ProtectedRoute requiredPermissions={["PlacesAdmin", "UserAdmin", "CountryAdmin"]}></ProtectedRoute>}>
              <Route path="/admin" element={<Admin></Admin>}></Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </LocalizationProvider>

  );
}

export default App;