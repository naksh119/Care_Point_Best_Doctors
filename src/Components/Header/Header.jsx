import Signin from "../SignInPage/Signin";
import Login from "../LoginPage/Login";
import { useState } from "react";
import "./Header.css";

function Header({id}) {
 
    const [signin, setSignin] = useState(false);
    const [login, setLogin] = useState(false);

    function showSignin() {
      setSignin(true);
    }

    function showLogin() {
      setLogin(true);
    }

  return (
    <>
      {/* header section start */}
      <header>
        {/* nav bar top section start */}
        <div className="navTopSection">
          <div className="topLeftSection">
            <img src="./images/logo.png" alt="Logo" id="main_logo" />
          </div>
          <div className="topRightSection">
            {/* work and time container section start */}
            <div className="workTimeContainer" id="workTimeContainer">
              <div className="icon_container">
                <img src="./images/clock_icon.png" alt="clock" id="clcokIcon" />
              </div>
              <div className="text_container">
                <p id="workTime" className="workTime">
                  WORK TIME: 09:00 -17:00
                </p>
                <p id="workTimeday" className="workTimeday">
                  Saturday and Sunday-CLOSED
                </p>
              </div>
            </div>
            {/* work and time container section end */}

            {/* mail container section start */}
            <div className="workTimeContainer" id="mailContainer">
              <div className="icon_container">
                <img src="./images/mail_icon.png" alt="clock" id="mailkIcon" />
              </div>
              <div className="text_container" id="callTextContainer">
                <p id="workTime" className="workTime">
                  MAIL US
                </p>
                <p id="workTimeday" className="workTimeday">
                  free@psdfreebies.com
                </p>
              </div>
            </div>
            {/* mail container section end */}

            {/* call container section start */}
            <div className="workTimeContainer" id="callContainer">
              <div className="icon_container">
                <img src="./images/phone_icon.png" alt="clock" id="phoneIcon" />
              </div>
              <div className="text_container" id="callTextContainer">
                <p id="workTime" className="workTime">
                  CALL US
                </p>
                <p id="workTimeday" className="workTimeday">
                  +0123 456 78900
                </p>
              </div>
            </div>
            {/* call container section end */}
          </div>
        </div>
        <hr
          style={{
            width: "99%",
            border: "1px solid #b4b4b4",
            margin: "0 auto",
          }}
        />
        {/* nav bar top section end */}

        <div className="navBottomSection">
          <div className="navbarLeftSection">
            <ol>
              <li>
                <a href="#Home" id='home'>Home</a>
              </li>
              <li>
                <a href="#featureSection" id='about'>About</a>
              </li>
              <li>
                <a href="#whyChooseUs" id={id}>Services</a>
              </li>
              <li>
                <a href="#gallerySection" id={id}>Gallary</a>
              </li>
              <li>
                <a href="#ourTeamSection" id={id}>Blog</a>
              </li>
              <li>
                <a href="#footer" id={id}>Contact us</a>
              </li>
            </ol>
          </div>
          <div className="navbarRightSection">
            <button className='bg-[#1a9bdc] h-10 w-30 rounded-full font-bold border-none
                    outline-none text-center letter-spacing-1.2 text-[#ffffff] 
                    cursor-pointerfont-[Mostela, sans-serif]' onClick={showSignin}>
                Sign In
            </button>
            <button className='bg-[#ffffff] h-10 w-30 rounded-full font-bold border-2
                    outline-none text-center letter-spacing-1.2 text-[#1a9bdc] 
                    cursor-pointerfont-[Mostela, sans-serif] ml-4' onClick={showLogin}>
                Log In
            </button>
            <Signin SigninPopup={signin} setSigninPopup={setSignin} title="Signin"/>
            <Login LoginPopup={login} setLoginPopup={setLogin} title="Login"/>
          </div>
        </div>
        {/* <hr /> */}
      </header>
      {/* header section end */}
    </>
  );
}

export default Header;
