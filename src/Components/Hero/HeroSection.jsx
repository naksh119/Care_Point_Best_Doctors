import React from 'react'
import './HeroSection.css'
import Button from '../../Button'

function HeroSection() {
  return (
    <>
       <section>
            <div className="hero_section">
                <div className="banner_content_container">
                    <h1 className='banner_heading'>We have Best Medicare Plan Options for you</h1>
                    <p className='banner_description'>
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium
                    </p>
                    <Button id="banner_button" title="READ MORE" />
                </div>

                <img src="/images/logo.png" alt="banner_logo" id='heroSectionLogo' onClick={() => window.scrollTo(0, 0)}/>
            </div>
       </section>
    </>
  )
}

export default HeroSection
