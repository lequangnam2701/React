import { createBrowserRouter } from 'react-router-dom';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentResult from './pages/PaymentResult';
import { Routes, Route } from 'react-router-dom';
import SelectCinema from './components/SelectCinema';

const router = createBrowserRouter([
    {
        path: '/payment-success',
        element: <PaymentSuccess />
    },
    // Add other routes here
]);

function AppRoutes() {
    return (
        <Routes>
            {/* ... other routes ... */}
            <Route path="/select-cinema" element={<SelectCinema />} />
            <Route path="/payment-result" element={<PaymentResult />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
        </Routes>
    );
}

export default AppRoutes;


