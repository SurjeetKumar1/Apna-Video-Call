import "../App.css";
import React from "react";
import { Link } from "react-router-dom";
function LandingPage() {
  return (
    <div className="landingPageContainer">
      <nav>
        <div className="navHeader">
          <h1>Apna Video Call</h1>
        </div>
        <div className="navList">
          <p>Join as Guest</p>
          <p>Register</p>
          <div role="button">
            <p>Login</p>
          </div>
        </div>
      </nav>
      <div className="landingMainContainer">
        <div>
          <h1>
            <span style={{ color: "#FF9839" }}>Connect</span> with your loves
            Ones
          </h1>
          <p>Cover a distance by Apna Video Call</p>

          <Link to="/auth">
            <div role="button">Get Started</div>
          </Link>
        </div>
        <div>
          <img src="public/images/mobile.png" />
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
