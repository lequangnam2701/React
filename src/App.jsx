import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

{/*components */ }
import HeaderWithMenu from "./components/HeaderWithMenu.jsx";
import Footer from "./components/Footer";
import PaymentSuccess from './components/PaymentSuccess';
import PaymentResult from './pages/PaymentResult';
{/*Login */ }
import LoginComponent from "./pages/Login/TempalteLogin.jsx";
{/*Register */ }
import Register from "./pages/Register/Register";
{/*forgotpassword */ }
import RetrievePassword from "./pages/forgotpassword/forggepassword1";
{/*Home */ }
import Home from "./pages/Home/Home";
{/*SessionTimes */ }
import HomeSessionTimes from "./pages/SessionTimes/HomeSessionTimes";
{/*Events */ }
import Events from "./pages/Events/HomeEvents";
{/*Rewards */ }
import HOYTSRewards from "./pages/Rewards/HomeRewards";
{/*offers */ }
import HomeOffers from "./pages/Movie/offers/HomeOffers";
{/*Experiences */ }
import HomeExperiences from "./pages/Experiences/HomeExperiences";
{/*food-drink */ }
import FoodDrink from "./pages/food-drink/Home_food_drink";
{/*accessibility */ }
import Accessibility from "./pages/accessibility/homeaccessibility";
{/*functions */ }
import CombinedPage from "./pages/functions/HomeFunctions";
{/*Cinema */ }
import Cinemas from "./pages/Cinemas/HomeCinemas";
import CinemaDetail from "./pages/Cinemas/CinemaDetail";
{/*BuyTicket */ }
import BuyTicketMovie from "./pages/BuyTicket/BuyTicketMovie.jsx";
import SeatSelection from "./pages/BuyTicket/SeatSelection.jsx";
import Summary from "./pages/BuyTicket/Summary.jsx";
import PaymentPage from "./pages/BuyTicket/PaymentPage.jsx";
{/*Movie */ }
import HomeMovie from "./pages/Movie/HomeMovie";
import MovieDetail from "./pages/Movie/MoviDetail";
{/*Profile */ }
import App1 from "./pages/profile/profile";
import ChangePassword from "./pages/profile/changepassword";
import HoytsXtremeScreen from "./pages/Cinemas/HoytsXtremeScreen.jsx";
import MenuMenu from "./pages/BuyTicket/Menu.jsx";
{/*Admin */ }
import AdminDashboard from "./pages/Admin/AdminDashboard";
import BookMovieTickets from "./pages/Movie/BookMovieTickets.jsx";
import BookMovieTickets1 from "./pages/Movie/BookMovieTickets.jsx";
import SelectCinemas from "./pages/Cinemas/SelectCinema.jsx";
import SelectCinemas1 from "./pages/Cinemas/SelectCinema.jsx";
import AdminHome from "./pages/Admin/AdminDashboard1.jsx";
import ShowingTimeManagement from "./pages/Admin/ShowingTimeManagement/ShowingTimeManagement.jsx";

{/*Staff Booking */}
import Staff_home from "./pages/Staff_BookingTicketOnline/HomePage/Staff_bookingTicket_home.jsx";
import BookingTicketMovie from "./pages/Staff_BookingTicketOnline/BookingTicket/BookingTicketMovie.jsx";
import Menu_staffBooking from "./pages/Staff_BookingTicketOnline/BookingTicket/Menu_staffBooking";
import Summary_staffBooking from "./pages/Staff_BookingTicketOnline/BookingTicket/Summary_staffBooking";
import Print_ticket from "./pages/Staff_BookingTicketOnline/BookingTicket/Print_ticket";

function Layout({ children }) {
  const location = useLocation();
  const hideHeaderFooter = ["/login", "/register", "/forgotpassword", "/payment-success", "/payment-result"].some(path => location.pathname.startsWith(path)) || location.pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen">
      {/* HeaderWithMenu thay Sidebar + Header */}
      {!hideHeaderFooter && <HeaderWithMenu />}
      <div className="flex-1">{children}</div>
      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<LoginComponent />} />
                <Route path="/register" element={<Register />} />
                <Route path="/ChangePassword" element={<ChangePassword />} />
                <Route path="/forgotpassword" element={<RetrievePassword />} />

                <Route path="/sessiontimes" element={<HomeSessionTimes />} />

                <Route path="/movie" element={<HomeMovie />} />
                <Route path="/detail/:movieId" element={<MovieDetail />} />

                <Route path="/events" element={<Events />} />

                <Route path="/cinemas" element={<Cinemas />} />
                <Route path="/cinemadetail/:id" element={<CinemaDetail />} />

                <Route path="/rewards" element={<HOYTSRewards />} />

                <Route path="/offers" element={<HomeOffers />} />

                <Route path="/experiences" element={<HomeExperiences />} />

                <Route path="/food-drink" element={<FoodDrink />} />

                <Route path="/functions" element={<CombinedPage />} />

                <Route path="/accessibility" element={<Accessibility />} />

                <Route path="/buyTicketMovie/:id" element={<BuyTicketMovie />} />
                <Route path="/seatselection" element={<SeatSelection />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/payment" element={<PaymentPage />} />

                <Route path="/profile" element={<App1 />} />

                <Route path="/HoytsXtremeScreen" element={<HoytsXtremeScreen />} />
                <Route path="/HomeMovie" element={<HomeMovie />} />
                <Route path="/Menu" element={<MenuMenu />} />
                <Route path="/summary" element={<Summary />} />

                <Route path="/BookMovieTickets" element={<BookMovieTickets1 />} />
                <Route path="/SelectCinemas" element={<SelectCinemas1 />} />

                <Route path="/payment-result" element={<PaymentResult />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />

                {/* Admin Routes */}
                <Route path="/admin/*" element={<AdminDashboard />} />

              </Routes>
            </Layout>
          }
        />

        {/*========================================================================*/}
        {/* Staff Booking */}
        <Route path="/staff/" element={<Staff_home />} />

        {/* Staff Booking Ticket */}
        <Route path="/bookingTicketMovie/:id" element={<BookingTicketMovie />} />

        {/* Staff Booking Ticket Menu */}
        <Route path="/menu_staffBooking" element={<Menu_staffBooking />} />

        {/* Staff Booking Ticket Summary */}
        <Route path="/summary_staffBooking" element={<Summary_staffBooking />} />

        {/* Staff Booking Ticket Print */}
        <Route path="/print_ticket" element={<Print_ticket />} />
        
      </Routes>
    </Router>
  );
}

export default App;
