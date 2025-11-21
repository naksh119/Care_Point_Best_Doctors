import React from 'react'
import "./Footer.css"
import Button from '../../Button'

function FooterForm() {
  return (
    <div className='footerFormContainer'>
       <h2 className='footerFormHeading'>Enquire Form</h2>

       <div className="formcontent">
        <input type="text" placeholder='Name' className='footerFormInput' />
        <input type="email" placeholder='Email' className='footerFormInput' />
        <textarea placeholder="Message" rows={10} className="footerFormInput"></textarea>
        <Button id="footerFormButton" title="Submit"/>
       </div>
    </div>
  )
}

export default FooterForm
