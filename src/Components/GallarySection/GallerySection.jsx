import React from "react";
import "./GallerySection.css";

function GallerySection() {
  return (
    <section id="gallerySection">
      {/* gallery section start */}
      <div className="gallerySection">
        {/* gallery top container start */}
        <div className="galleryTopConatiner">
          <h2 className="galleryTopContainerHeading">Gallery</h2>
          <p className="galleryTopConatinerDescription">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem sit
            voluptatem accusantium doloremque laudantium sit voluptatem
            accusantium doloremque laudantiumvoluptatem accusantium doloremque
            laudantium
          </p>
        </div>
        {/* gallery top container end */}

        {/* gallery bottom container start */}
        <div className="galleryBottomContainer">
          <img
            src="/images/gallary_first_image.png"
            alt="gallery_one"
            id="gallery_one"
          />
          <img
            src="/images/gallary_second_image.png"
            alt="gallery_two"
            id="gallery_two"
          />
          <img
            src="/images/gallary_third_image.png"
            alt="gallery_three"
            id="gallery_three"
          />
          <img
            src="/images/gallary_forth_image.png"
            alt="gallery_four"
            id="gallery_four"
          />
          <img
            src="/images/gallary_fifth_image.png"
            alt="gallery_five"
            id="gallery_five"
          />
          <img
            src="/images/gallary_sixth_image.png"
            alt="gallery_six"
            id="gallery_six"
          />
        </div>
        {/* gallery bottom container end */}
      </div>
      {/* gallery section end */}
    </section>
  );
}

export default GallerySection;
