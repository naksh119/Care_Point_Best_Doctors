import React from "react";
import "./FeatureSection.css";
import FeatureCard from "./FeatureCard";

function FeatureSection() {
  return (
    <>
      <section id="featureSection">
        <div className="feature_section">
          {/* feature section first card start*/}
          <FeatureCard
            id="feature_one_card"
            icon="/images/feature_one_icon.png"
            heading="Best Treatment"
            description="Sed ut perspiciatis unde omnis iste natus error sit 
                        voluptatem accusantium doloremque laudantium"
          />
          {/* feature section first card end */}

          {/* feature section second card */}
          <FeatureCard
            id='feature_two_card'
            icon="/images/feature_two_icon.png"
            heading="Emergency Help"
            description="Sed ut perspiciatis unde omnis iste natus error sit 
                        voluptatem accusantium doloremque laudantium"
          />
          {/* feature section second card end */}

          {/* feature section third card */}
           <FeatureCard
            id="feature_three_card"
            icon="/images/feature_three_icon.png"
            heading="Medical Staff"
            description="Sed ut perspiciatis unde omnis iste natus error sit 
                        voluptatem accusantium doloremque laudantium"
          />
          {/* feature section third card end */}

          {/* feature section fourth card */}
          <FeatureCard
            id="feature_four_card"
            icon="/images/feature_four_icon.png"
            heading="Qualified Doctors"
            description="Sed ut perspiciatis unde omnis iste natus error sit 
                        voluptatem accusantium doloremque laudantium"
          />
          {/* feature section fourth card end */}
        </div>
      </section>
    </>
  );
}

export default FeatureSection;
