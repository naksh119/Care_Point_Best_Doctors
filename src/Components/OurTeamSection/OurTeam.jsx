import "./OurTeam.css";
import OurTeamCards from "./OurTeamCards";

function OurTeam() {
  return (
    <>
      <section id="ourTeamSection">
        <div className="topContainer">
          <h2 className="topSectionHeading">Our Team</h2>
          <p className="topSectionDescription">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem sit
            voluptatem accusantium doloremque laudantium sit voluptatem
            accusantium doloremque laudantiumvoluptatem accusantium doloremque
            laudantium
          </p>
        </div>

        <div className="bottomContainer">
          <OurTeamCards
            doctorImg="/images/our_team_first_doctor_image.png"
            doctorName="Dr Ricky Doe"
            doctorDesignation="Assistant Surgeon"
            doctorSocialMediaIcon="/images/our_team_first_doctore_social_media_icon.png"
          />
          <OurTeamCards
            doctorImg="/images/our_team_second_doctor_image.png"
            doctorName="Dr Mesail peterson"
            doctorDesignation="Assistant Surgeon"
            doctorSocialMediaIcon="/images/our_team_first_doctore_social_media_icon.png"
          />
          <OurTeamCards
            doctorImg="/images/our_team_third_doctor_image.png"
            doctorName="Dr Peter Jonson"
            doctorDesignation="Assistant Surgeon"
            doctorSocialMediaIcon="/images/our_team_first_doctore_social_media_icon.png"
          />
          <OurTeamCards
            doctorImg="/images/our_team_forth_doctor_image.png"
            doctorName="Dr Rock Smith"
            doctorDesignation="Assistant Surgeon"
            doctorSocialMediaIcon="/images/our_team_first_doctore_social_media_icon.png"
          />
        </div>
      </section>
    </>
  );
}

export default OurTeam;
