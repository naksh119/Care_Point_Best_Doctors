import React from "react";
import "./Footer.css";
import GetInTouchFooter from "./GetInTouchFooter";
import LinkServices from "./LinkServices";
import FooterForm from "./FooterForm";
import FooterCopyWrite from "./FooterCopyWrite";

function Footer() {
  return (
    <>
      {/* footer section start */}
      <footer id="footer">
        <div className="footer_container">
          <GetInTouchFooter />
          <LinkServices 
            heading="Quick Links" 
            image='/images/play.png'
            link1='About Us'
            link2='Blog'
            link3='Contact Us'
            link4='Faq'
            link5='Insurance'
            link6='Privacy Policy'
          />
          <LinkServices 
            heading="Our Services" 
            image='/images/play.png'
            link1='Work Injuries'
            link2='Sports Injuries'
            link3='Cold Laser Therapy'
            link4='Massage Therapy'
            link5='Physiotherapy'
            link6='Chiropratic Therapy'
          />
          <FooterForm/>
        </div>
        <FooterCopyWrite 
          title="Copyright © 2017. PSDfreebies.com | 
          Best PSD Template for freelancer and agencies"
        />
      </footer>
      {/* footer section end */}
    </>
  );
}

export default Footer;
