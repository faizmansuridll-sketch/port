import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE (Information Security)</h4>
                <h5>Vellore Institute of Technology</h5>
              </div>
              <h3>GPA 7.57</h3>
            </div>
            <p>
              Focused on core computer science disciplines including software engineering, database management, distributed systems, cryptography, and network security.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Java Backend Developer Intern</h4>
                <h5>PSA Infotech (Client: Tavant)</h5>
              </div>
              <h3>2025-26</h3>
            </div>
            <p>
              Designed microservices using Spring Boot and MySQL, implemented JWT authentication with role-based access control, managed deployments on AWS, and optimized database queries and Hibernate caching.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Azure AI Engineer & AWS Solutions Architect</h4>
                <h5>Microsoft &amp; Forage Simulations</h5>
              </div>
              <h3>2025-26</h3>
            </div>
            <p>
              Certified Microsoft Azure AI Engineer Associate (Score: 821/1000). Completed hands-on simulations for AWS Solutions Architecture and Software Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
