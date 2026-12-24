import { Link } from "react-router-dom";

function Footer() {
  const quickLinks = [
    { title: "Home", path: "/" },
    { title: "Browse Jobs", path: "/jobs" },
    { title: "Job Seekers", path: "/job-seekers" },
  ];

  const memberLinks = [
    { title: "Create a Graduate Account", path: "/join/graduate" },
    { title: "Create a Company Account", path: "/join/company" },
    { title: "Find Opportunities", path: "/jobs" },
    { title: "Browse Candidates", path: "/job-seekers" },
  ];

  const contactLinks = [
    {
      title: "Lebanon-Tyre",
      path: "https://maps.app.goo.gl/JGPTGPHxnuvn2wc77",
      type: "location",
    },
    {
      title: "info@talentbridge.com",
      path: "mailto:info@talentbridge.com",
      type: "email",
    },
    {
      title: "+961 81 127 848",
      path: "https://wa.me/96181127848",
      type: "whatsapp",
    },
  ];

  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerBrand">
          <h2>
            Talent<span>Bridge</span>
          </h2>

          <p>
            Connecting emerging talent with meaningful opportunities. Discover,
            connect, and build your future with TalentBridge.
          </p>

          <div className="footerSocials">
            <a
              href="https://www.linkedin.com/in/hiba-nasrallah-70445b381?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="https://www.instagram.com/hibaa.nasrallah_?evlk=MWRhZnR6ZTRqbGNjbw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              ig
            </a>

            <a
              href="https://www.facebook.com/share/1EgKja8n5H/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              f
            </a>
          </div>
        </div>

        <div className="footerColumn">
          <h3>Quick Links</h3>

          {quickLinks.map((link, index) => (
            <Link to={link.path} key={index}>
              {link.title}
            </Link>
          ))}
        </div>

        <div className="footerColumn">
          <h3>For Members</h3>

          {memberLinks.map((link, index) => (
            <Link to={link.path} key={index}>
              {link.title}
            </Link>
          ))}
        </div>

        <div className="footerColumn">
          <h3>Get in Touch</h3>
          {contactLinks.map((link, index) => (
            <a
              href={link.path}
              key={index}
              target={
                link.type === "location" || link.type === "whatsapp"
                  ? "_blank"
                  : undefined
              }
              rel={
                link.type === "location" || link.type === "whatsapp"
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {link.title}
            </a>
          ))}
        </div>
      </div>

      <div className="footerBottom">
        <p>© {new Date().getFullYear()} TalentBridge. All Rights Reserved.</p>
        <p>Connecting Talent. Creating Opportunities.</p>
      </div>
    </footer>
  );
}

export default Footer;
