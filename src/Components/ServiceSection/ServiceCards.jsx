import React from 'react'

function ServiceCards({servicecardimage,servicecardHeading, servicedateInformation, servicecarddescription}) {
  return (
    <div className='serviceCard'>
      <img src={servicecardimage}
      alt="service_card_image" />
       <h2 className='servicecardHeading'>
        {servicecardHeading}
       </h2>
       <p className='servicedateInformation'>
        {servicedateInformation}
       </p>
       <p className='servicecarddescription'>
        {servicecarddescription}
       </p>
    </div>
  )
}

export default ServiceCards
