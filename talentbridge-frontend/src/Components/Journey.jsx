
function Journey() {

  const steps = [
    {
      number: "01",
      title: "Graduate",
      description: "Create your profile with education, skills and certifications.",
      image: "Public/images/GraduateImage.jpg"
    },
    {
      number: "02",
      title: "Showcase",
      description: "Add projects with repositories, images and live demos.",
      image: "Public/images/ShowcaseImage.jpg"
    },
    {
      number: "03",
      title: "Get discovered",
      description: "Recruiters search by skills and discover your profile.",
      image: "Public/images/GetDiscoveredImage.jpg"
    },
    {
      number: "04",
      title: "Get hired",
      description: "Accept invitations and track every application.",
      image: "Public/images/GetHiredImage.jpg"
    }
  ];

  return (
    <section className="journeySection">

      <p className="journeyLabel">THE JOURNEY</p>

      <h2>From graduation day to<br /> your first offer.</h2>

      <div className="journeyCards">

        {steps.map((step) => (
          <div className="journeyCard" key={step.number}>

            <img src={step.image} alt={step.title} />

            <div className="journeyCardContent">
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Journey;
