import { Link } from "react-router-dom";
function JoinTalentBridge() {
  return (
    <section className="joinSection" id="join">
      <div className="joinContent">
        <p className="joinLabel">YOUR NEXT OPPORTUNITY STARTS HERE</p>

        <h2>
          Ready to Build Your <span>Future?</span>
        </h2>

        <p className="joinDescription">
          Whether you're looking for your first opportunity or searching for
          your next great hire, TalentBridge brings the right people together.
        </p>

        <div className="joinButtons">
          <Link to="/join/graduate" className="joinGraduateButton">
            Join as a Graduate
          </Link>

          <Link to="/join/company" className="joinCompanyButton">
            Join as a Company
          </Link>
        </div>
      </div>
    </section>
  );
}

export default JoinTalentBridge;
