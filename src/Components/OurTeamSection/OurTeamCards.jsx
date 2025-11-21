import React from 'react'

function OurTeamCards({doctorImg, doctorName, doctorDesignation, doctorSocialMediaIcon}) {
  return (
    <>
       <div className="firstCard">
            <img
              src={doctorImg}
              alt="first_card_doctor_image"
              id='first_doctor_image'
            />
            <h3 className="doctor_name">{doctorName}</h3>
            <p className="doctor_description">{doctorDesignation}</p>
            <img
              src={doctorSocialMediaIcon} 
              alt="first_card_social_media_icon" id='first_card_social_media_icon'
            />
          </div>
    </>
  )
}

export default OurTeamCards
