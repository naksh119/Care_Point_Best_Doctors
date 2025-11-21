import "./Service.css";
import ServiceTop from "./ServiceTop";
import ServiceCards from "./ServiceCards";
import Button from "../../Button";
function Service() {
  return (
    <>
      <section>
        <div className="service_section">
          <div className="serviceSectionLeftConatiner">
            <ServiceTop
              serviceHeading="How We Works"
              serviceDescription="Sed ut perspiciatis unde omnis 
              iste natus error sit voluptatem sit voluptatem 
              accusantium doloremque laudantium sit voluptatem 
              accusantium laudantium description laudantium
                audantiumvolupta doloremque laudantium description"
            />
            <div className="servicecardsconatiner">
              <ServiceCards
                servicecardimage="/images/service_first_card_image.png"
                servicecardHeading="Lorem ipsum dolor sit amet."
                servicedateInformation="April 19, 2017 | Dr Jon Doe"
                servicecarddescription="
                   Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium  doloremque laudantium 
                    doloremque laudantium"
              />

              <ServiceCards
                servicecardimage="/images/service_second_card_image.png"
                servicecardHeading="Lorem ipsum dolor sit amet."
                servicedateInformation="April 19, 2017 | Dr Lorea peterson"
                servicecarddescription="
                   Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium  doloremque laudantium 
                    doloremque laudantium"
              />
            </div>

            <Button id="serviceSectionButton" title="READ MORE" />
          </div>

          <div className="serviceSectionRightConatiner">
            <ServiceTop
              serviceHeading="Our Creative"
              serviceDescription="Sed ut perspiciatis unde omnis 
              iste natus error sit voluptatem sit voluptatem 
              accusantium doloremque laudantium sit voluptatem 
              accusantium laudantium description laudantium
              accusantium doloremque laudantium sit voluptatem 
              laudantium sit voluptatem sit error sit"
            />

            <div className="service_section_middle_bottom_container">
              <div className="btn">
                <div className="circle">
                  <img src="..//images/play.png" alt="" />
                </div>
                <p className="btn_text">Heart Treatment</p>
              </div>
              <p className="servicesectionbottomtext">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                sit voluptatem accusantium doloremque laudantium voluptatem sit
                voluptatem accusantium doloremque laudantium sit voluptatem
                accusantium doloremque laudantium voluptatem accusantium
                doloremque laudantium
              </p>
            </div>

            <div className="service_section_right_bottom_container">
              <div className="btn">
                <div className="circle">
                  <img src="..//images/play.png" alt="" />
                </div>
                <p className="btn_text">Heart Treatment</p>
              </div>
              <div className="btn">
                <div className="circle">
                  <img src="..//images/play.png" alt="" />
                </div>
                <p className="btn_text">Heart Treatment</p>
              </div>
              <div className="btn">
                <div className="circle">
                  <img src="..//images/play.png" alt="" />
                </div>
                <p className="btn_text">Heart Treatment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Service;
