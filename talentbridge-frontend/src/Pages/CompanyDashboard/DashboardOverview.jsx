function DashboardOverview() {
  const statistics = [
    {
      id: 1,
      title: "Active Job Posts",
      value: 5,
      icon: "▣",
      description: "Currently published jobs",
    },
    {
      id: 2,
      title: "Total Applications",
      value: 48,
      icon: "▤",
      description: "Applications received",
    },
    {
      id: 3,
      title: "Meeting Requests",
      value: 8,
      icon: "▦",
      description: "Pending and upcoming meetings",
    },
    {
      id: 4,
      title: "Candidates Viewed",
      value: 32,
      icon: "◉",
      description: "Profiles explored",
    },
  ];

  const activities = [
    {
      id: 1,
      title: "New application received",
      description: "A candidate applied for Frontend Developer.",
      date: "Today",
      icon: "📄",
    },
    {
      id: 2,
      title: "New meeting request",
      description: "A candidate requested a meeting.",
      date: "Yesterday",
      icon: "📅",
    },
    {
      id: 3,
      title: "Job opportunity published",
      description: "Software Engineer position is now active.",
      date: "2 days ago",
      icon: "💼",
    },
  ];

  const today = new Date();

  return (
    <div className="overviewPage">
      <div className="overviewWelcome">
        <strong>
          {today.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </strong>
      </div>

      <div className="statisticsGrid">
        {statistics.map((stat) => (
          <div className="statCard" key={stat.id}>
            <div className="statCardTop">
              <span className="statIcon">{stat.icon}</span>
              <span className="statValue">{stat.value}</span>
            </div>

            <h3>{stat.title}</h3>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="overviewActivity">
        <div className="activityHeader">
          <h2>Recent Activity</h2>
          <span>Latest updates</span>
        </div>

        <div className="activityList">
          {activities.map((activity) => (
            <div className="activityItem" key={activity.id}>
              <div className="activityIcon">{activity.icon}</div>

              <div className="activityDetails">
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </div>

              <span className="activityDate">{activity.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DashboardOverview;
