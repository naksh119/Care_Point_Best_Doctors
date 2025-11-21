import React from "react";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  return (
    <section id='whyChooseUs'>
      {/* why choose us section start */}
      <div className="why_choose_us_section">
        {/* why choseee us top container start */}
        <div className="why_choose_us_top_container">
          <h2 className="whyChooseUSTopContainerHeading">Why Choose Us ?</h2>
          <p className="whyChooseUSTopContainerDescription">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem sit
            voluptatem accusantium doloremque laudantium sit voluptatem
            accusantium doloremque laudantium
          </p>
        </div>
        {/* why choseee us top container end */}

        {/* why choose us bottom container start */}
        <div className="why_choose_us_bottom_container">
          {/* left sections start */}
          <div className="leftsection">
            {/* left top container box start */}
            <div className="leftTopcontainerBox">
              <div className="leftTopcontent">
                <div className="iconConatiner">
                  <img
                    src="/images/why_choose_us_first_card_icon.png"
                    alt="why_choose_us_first_card_icon"
                    id="why_choose_us_first_card_icon"
                  />
                </div>
                <h2 className="leftTopContentHeading">Professional</h2>
              </div>
              <p className="leftTopContentdescription">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium
              </p>
            </div>
            {/* left top container box end */}

            {/* left bottom container box start */}
            <div className="leftTopcontainerBox">
              <div className="leftTopcontent">
                <div className="iconConatiner">
                  <img
                    src="/images/why_choose_us_second_card_icon.png"
                    alt="why_choose_us_first_card_icon"
                    id="why_choose_us_first_card_icon"
                  />
                </div>
                <h2 className="leftTopContentHeading">Professional</h2>
              </div>
              <p className="leftTopContentdescription">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium
              </p>
            </div>
            {/* left bottom container box end */}
          </div>
          {/* left sections end */}

          {/* middle sections start */}
          <div className="middlesection">
            <img
              src="/images/lady_doctor_image.png"
              alt="Lady_doctor_image"
            />
          </div>
          {/* middle sections end */}

          {/* right sections start */}
           <div className="rightsection">
            {/* left top container box start */}
            <div className="leftTopcontainerBox">
              <div className="leftTopcontent">
                <div className="iconConatiner">
                  <img
                    src="/images/why_choose_us_third_icon.png"
                    alt="why_choose_us_first_card_icon"
                    id="why_choose_us_first_card_icon"
                  />
                </div>
                <h2 className="leftTopContentHeading">Professional</h2>
              </div>
              <p className="leftTopContentdescription">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium
              </p>
            </div>
            {/* left top container box end */}

            {/* left bottom container box start */}
            <div className="leftTopcontainerBox">
              <div className="leftTopcontent">
                <div className="iconConatiner">
                  <img
                    src="/images/why_choose_us_forth_icon.png"
                    alt="why_choose_us_first_card_icon"
                    id="why_choose_us_first_card_icon"
                  />
                </div>
                <h2 className="leftTopContentHeading">Professional</h2>
              </div>
              <p className="leftTopContentdescription">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium
              </p>
            </div>
            {/* left bottom container box end */}
          </div>
          {/* right sections end */}
        </div>
        {/* why choose us bottom container end */}
      </div>
      {/* why choose us section end */}
    </section>
  );
}

export default WhyChooseUs;
