import { BookingFlow } from "./booking/BookingFlow";
import { Chrome } from "./booking/Chrome";
import "./booking/booking.css";

function App() {
  return (
    <Chrome framework="Vite" repoUrl="https://github.com/Webflow-Examples/simple-booking-vite">
      <BookingFlow />
    </Chrome>
  );
}

export default App;
