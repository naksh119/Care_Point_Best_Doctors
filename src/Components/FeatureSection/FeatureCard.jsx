import React from 'react'
import "./FeatureSection.css"

function FeatureCard({icon, heading, description,id}) {
  return (
    <>
       <div className="firstFeatureCardSection" id={id}>
                <div className="feature_content_circle">
                    <img src={icon} alt="feacture_first_card_icon" id='feature_one_icon' />
                </div>
                <div className="firstSectionCardContent">
                    <h2 className='firstSectionCardHeading'>{heading}</h2>
                    <p className='firstSectionCardDescription'>
                       {description}
                    </p>
                </div>
            </div>
    </>
  )
}

export default FeatureCard
