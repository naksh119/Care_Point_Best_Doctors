import React from "react";
import "./AchivementSection.css";

function AchivementSection() {
  return (
    <>
      {/* Achivement Section Start */}
      <div className="AchivementSection">
        {/* Achivement Section First Card Start */}
        <div className="firstAchivementCard">
          <img
            src="/images/achivement_first_card_icon.png"
            alt="achivemnt_First_card_icon"
            id='achivemnt_First_card_icon'
          />

          <p className='firstAchivementCardNumbers'>1000<span>+</span></p>
           <hr />

          <p className='firstAchivementCardDescription'>Happy Customers</p>

        </div>
        {/* Achivement Section First Card End */}

        {/* Achivement Section second Card Start */}
        <div className="firstAchivementCard">
          <img
            src="/images/achivement_second_card_icon.png"
            alt="achivemnt_First_card_icon"
            id='achivemnt_First_card_icon'
          />

          <p className='secondAchivementCardNumbers'>2017</p>
           <hr />

          <p className='firstAchivementCardDescription'>Top Hospitality</p>

        </div>
        {/* Achivement Section second Card End */}

         {/* Achivement Section Third Card Start */}
        <div className="firstAchivementCard">
          <img
            src="/images/achivement_third_card_icon.png"
            alt="achivemnt_First_card_icon"
            id='achivemnt_First_card_icon'
          />

          <p className='thirdAchivementCardNumbers'>1105</p>
           <hr />

          <p className='firstAchivementCardDescription'>Innovative Approach</p>

        </div>
        {/* Achivement Section Third Card End */}


         {/* Achivement Section Forth Card Start */}
        <div className="firstAchivementCard">
          <img
            src="/images/achivement_forth_card_icon.png"
            alt="achivemnt_First_card_icon"
            id='achivemnt_First_card_icon'
          />

          <p className='firstAchivementCardNumbers'>500<span>+</span></p>
           <hr />

          <p className='firstAchivementCardDescription'>Lung Replacement</p>

        </div>
        {/* Achivement Section Forth Card End */}

      </div>
      {/* Achivement Section End */}
    </>
  );
}

export default AchivementSection;
