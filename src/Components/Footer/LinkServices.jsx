import React from 'react'
import "./Footer.css"

function LinkServices(
    {
        heading, 
        image, 
        link1,
        link2,
        link3,
        link4,
        link5,
        link6
    }
) {
  return (
    <div className='linkServices_conatiner'>
      <h2 className='linkServicesFooterHeading'>{heading}</h2>

      <div className='linkServices_list'>
        <div className='linkServices_list_item'>
            <img src={image} alt="" />
            <a href="#">{link1}</a>
        </div>
         <div className='linkServices_list_item'>
            <img src={image} alt="" />
            <a href="#">{link2}</a>
        </div>
         <div className='linkServices_list_item'>
            <img src={image} alt="" />
            <a href="#">{link3}</a>
        </div>
         <div className='linkServices_list_item'>
            <img src={image} alt="" />
            <a href="#">{link4}</a>
        </div>
         <div className='linkServices_list_item'>
            <img src={image} alt="" />
            <a href="#">{link5}</a>
        </div>
         <div className='linkServices_list_item'>
            <img src={image} alt="" />
            <a href="#">{link6}</a>
        </div>
      </div>
    </div>
  )
}

export default LinkServices
