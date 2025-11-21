import './Service.css';

function ServiceTop({serviceHeading,serviceDescription}) {
  return (
    <div className="service_top_section">
        <h1 className="servicesectiontopheading">
            {serviceHeading}
        </h1>
        <p className="servicesectiontopdescription">
            {serviceDescription}
        </p>
    </div>
  );
}

export default ServiceTop;
