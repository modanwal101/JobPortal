import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Login";
import ApplyJob from "./pages/ApplyJob";
import Applications from "./pages/Applications";

import Navbar from "./components/Navbar";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/jobs"
                    element={<Jobs />}
                />

                <Route
                    path="/jobs/:id"
                    element={<JobDetails />}
                />

                <Route
                    path="/jobs/:id/apply"
                    element={<ApplyJob />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/applications"
                    element={<Applications />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;