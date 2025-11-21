import React from 'react'
import './Ctc.css'
import Button from '../../Button'

function Ctc() {
  return (
    <>
        <div className="ctcContainer">
          <p className='ctcText'>
            New Patient Special offer Complimentary Consultation
          </p>
          <Button id="ctcButton" title="READ MORE"/>
        </div>
    </>
  )
}

export default Ctc
