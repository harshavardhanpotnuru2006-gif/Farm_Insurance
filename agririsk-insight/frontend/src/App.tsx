import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { FarmerEntry } from './pages/FarmerEntry';
import { CropEntry } from './pages/CropEntry';
import { WeatherAnalysis } from './pages/WeatherAnalysis';
import { SoilAnalysis } from './pages/SoilAnalysis';
import { RiskAnalysis } from './pages/RiskAnalysis';
import { Premium } from './pages/Premium';
import { Approval } from './pages/Approval';
import { Claims } from './pages/Claims';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Officer Workflow Routes */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/farmer-entry" element={<PrivateRoute><FarmerEntry /></PrivateRoute>} />
        <Route path="/crop-entry" element={<PrivateRoute><CropEntry /></PrivateRoute>} />
        <Route path="/weather-analysis" element={<PrivateRoute><WeatherAnalysis /></PrivateRoute>} />
        <Route path="/soil-analysis" element={<PrivateRoute><SoilAnalysis /></PrivateRoute>} />
        <Route path="/risk-analysis" element={<PrivateRoute><RiskAnalysis /></PrivateRoute>} />
        <Route path="/premium" element={<PrivateRoute><Premium /></PrivateRoute>} />
        <Route path="/approval" element={<PrivateRoute><Approval /></PrivateRoute>} />
        <Route path="/claims" element={<PrivateRoute><Claims /></PrivateRoute>} />
        
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
