import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import StarRating from "./component/StarRating";
import Test from "./Test";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />

    {/* <StarRating
      maxRating={5}
      messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
    />
    <StarRating
      maxRating={10}
      color="red"
      size={100}
      className="test"
      defaultRating={3}
    />
    <Test /> */}
  </StrictMode>
);
