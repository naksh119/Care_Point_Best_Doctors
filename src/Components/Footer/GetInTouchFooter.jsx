import React from "react";
import "./Footer.css";

function GetInTouchFooter() {
  return (
    <div className="getInTouchFooterContainer">
      <h2 className="getInTouchFooterHeading">Get In Touch</h2>
      <div className="getInTouchlist">
        <GetInTouchList
          image="/images/footer_mail_icon.png"
          text="free@psdfreebies.com"
          text2="free@psdfreebies.com"
        />
        <GetInTouchList
          id="getInTouchPhone"
          image="/images/footer_phone_icon.png"
          text="+0123 456 78900"
          text2="+0123 456 78900"
        />
        <GetInTouchList
          id="getInTouchMap"
          image="/images/footer_map_icon.png"
          text="23, Main Road , New City,"
          text2="My Country 123456"
        />
      </div>

      <img
        src="/images/footer_social_media_icons.png"
        alt="social_media_icon"
        id="footerSocialMedia"
      />
    </div>
  );
}

function GetInTouchList({ id, image, text, text2 }) {
  return (
    <div className="getInTouchCards">
      <img src={image} id={id} alt="" />
      <div className="getInTouchCardText">
        <p>{text}</p>
        <p>{text2}</p>
      </div>
    </div>
  );
}


export default GetInTouchFooter;
