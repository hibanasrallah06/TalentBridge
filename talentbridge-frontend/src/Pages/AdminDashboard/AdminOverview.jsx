
function AdminOverview() {
  const statistics = [
    {
      title: "Total Users",
      value: "248",
      icon: "♙",
      description: "Registered accounts",
      color: "purple",
    },
    {
      title: "Companies",
      value: "42",
      icon: "▣",
      description: "Registered companies",
      color: "blue",
    },
    {
      title: "Job Seekers",
      value: "206",
      icon: "♧",
      description: "Active job seekers",
      color: "yellow",
    },
    {
      title: "Job Postings",
      value: "86",
      icon: "▤",
      description: "Published opportunities",
      color: "green",
    },
  ];

  const recentActivities = [
    {
      title: "New company registered",
      detail: "Tech Solutions joined TalentBridge.",
      date: "Dec 25, 2026",
      status: "Pending",
    },
    {
      title: "New job posted",
      detail: "Frontend Developer at Creative Studio.",
      date: "Dec 24, 2026",
      status: "Published",
    },
    {
      title: "New job seeker registered",
      detail: "A new candidate created an account.",
      date: "Dec 23, 2026",
      status: "Active",
    },
    {
      title: "Company registration",
      detail: "Digital Systems submitted its details.",
      date: "Dec 22, 2026",
      status: "Pending",
    },
  ];

  return (
    <div className="adminOverview">

      {/* Statistics */}
      <div className="adminStatsGrid">
        {statistics.map((stat) => (
          <div className="adminStatCard" key={stat.title}>
            <div className="adminStatTop">
              <div className={`adminStatIcon ${stat.color}`}>
                {stat.icon}
              </div>
            </div>

            <h2>{stat.value}</h2>
            <h4>{stat.title}</h4>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Main dashboard sections */}
      <div className="adminOverviewGrid">

        {/* Recent Activities */}
        <div className="adminPanel">
          <div className="adminPanelHeader">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest activity across the platform.</p>
            </div>
          </div>

          <div className="adminActivityList">
            {recentActivities.map((activity, index) => (
              <div className="adminActivityItem" key={index}>
                <div className="adminActivityDot"></div>

                <div className="adminActivityInfo">
                  <h4>{activity.title}</h4>
                  <p>{activity.detail}</p>
                  <span>{activity.date}</span>
                </div>

                <span
                  className={`adminActivityStatus ${
                    activity.status.toLowerCase()
                  }`}
                >
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="adminPanel">
          <div className="adminPanelHeader">
            <div>
              <h3>Pending Approvals</h3>
              <p>Companies waiting for review.</p>
            </div>

            <span className="pendingCount">2</span>
          </div>

          <div className="pendingCompany">
            <div className="pendingCompanyIcon">T</div>

            <div>
              <h4>Tech Solutions</h4>
              <p>Technology Company</p>
            </div>
          </div>

          <div className="pendingCompany">
            <div className="pendingCompanyIcon">D</div>

            <div>
              <h4>Digital Systems</h4>
              <p>Software Development</p>
            </div>
          </div>

          <div className="pendingApprovalNote">
            <span>!</span>
            <p>
              These companies are waiting for administrator approval.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminOverview;
