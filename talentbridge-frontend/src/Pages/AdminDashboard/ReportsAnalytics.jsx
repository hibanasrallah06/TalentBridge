function ReportsAnalytics() {
  const monthlyApplications = [
    { month: "Jan", applications: 35 },
    { month: "Feb", applications: 48 },
    { month: "Mar", applications: 42 },
    { month: "Apr", applications: 65 },
    { month: "May", applications: 58 },
    { month: "Jun", applications: 78 },
    { month: "Jul", applications: 70 },
    { month: "Aug", applications: 90 },
    { month: "Sep", applications: 82 },
    { month: "Oct", applications: 105 },
    { month: "Nov", applications: 95 },
    { month: "Dec", applications: 120 },
  ];

  const jobCategories = [
    { name: "Technology", count: 42, color: "#7770F5" },
    { name: "Design", count: 25, color: "#FFC857" },
    { name: "Marketing", count: 18, color: "#54A6E8" },
    { name: "Education", count: 15, color: "#36B987" },
  ];

  const hiringResults = [
    { name: "Hired", count: 28, color: "#36B987" },
    { name: "Shortlisted", count: 42, color: "#7770F5" },
    { name: "Under Review", count: 65, color: "#FFC857" },
    { name: "Rejected", count: 35, color: "#E77979" },
  ];

  const activities = [
    {
      title: "New company registered",
      description: "Creative Studio joined TalentBridge.",
      date: "Today",
      icon: "▣",
    },
    {
      title: "New job published",
      description: "Frontend Developer at Tech Solutions.",
      date: "Yesterday",
      icon: "▤",
    },
    {
      title: "Application received",
      description: "A candidate applied for UI/UX Designer.",
      date: "Yesterday",
      icon: "▧",
    },
    {
      title: "Meeting completed",
      description: "An interview was completed successfully.",
      date: "2 days ago",
      icon: "▦",
    },
  ];

  const maxApplications = Math.max(
    ...monthlyApplications.map((item) => item.applications)
  );

  const totalCategoryJobs = jobCategories.reduce(
    (total, category) => total + category.count,
    0
  );

  const totalHiringResults = hiringResults.reduce(
    (total, result) => total + result.count,
    0
  );

  return (
    <div className="adminReports">
      {/* Overview Statistics */}
      <div className="adminReportStats">
        <div className="adminReportStat">
          <div className="reportStatIcon purple">♙</div>
          <div>
            <p>Total Job Seekers</p>
            <h2>1,250</h2>
            <span className="reportGrowth">↑ 12% this month</span>
          </div>
        </div>

        <div className="adminReportStat">
          <div className="reportStatIcon yellow">▣</div>
          <div>
            <p>Registered Companies</p>
            <h2>186</h2>
            <span className="reportGrowth">↑ 8% this month</span>
          </div>
        </div>

        <div className="adminReportStat">
          <div className="reportStatIcon blue">▤</div>
          <div>
            <p>Total Job Posts</p>
            <h2>320</h2>
            <span className="reportGrowth">↑ 15% this month</span>
          </div>
        </div>

        <div className="adminReportStat">
          <div className="reportStatIcon green">▧</div>
          <div>
            <p>Total Applications</p>
            <h2>2,480</h2>
            <span className="reportGrowth">↑ 20% this month</span>
          </div>
        </div>
      </div>

      {/* Monthly Applications Chart */}
      <div className="adminReportCard applicationsChartCard">
        <div className="adminReportCardHeader">
          <div>
            <h2>Application Trends</h2>
            <p>Monthly applications received throughout the year.</p>
          </div>
          <span className="reportPeriod">2026</span>
        </div>

        <div className="applicationChart">
          <div className="chartYAxis">
            <span>120</span>
            <span>90</span>
            <span>60</span>
            <span>30</span>
            <span>0</span>
          </div>

          <div className="chartPlot">
            <div className="chartGridLines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="applicationBars">
              {monthlyApplications.map((item) => (
                <div className="applicationBarColumn" key={item.month}>
                  <div className="applicationBarWrapper">
                    <div
                      className="applicationBar"
                      style={{
                        height: `${(item.applications / maxApplications) * 100}%`,
                      }}
                      title={`${item.applications} applications`}
                    ></div>
                  </div>
                  <span>{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category and Hiring Charts */}
      <div className="adminReportChartsGrid">
        <div className="adminReportCard">
          <div className="adminReportCardHeader">
            <div>
              <h2>Jobs by Category</h2>
              <p>Distribution of published job opportunities.</p>
            </div>
          </div>

          <div className="categoryChart">
            <div
              className="categoryDonut"
              style={{
                background: `conic-gradient(
                  #7770F5 0% 42%,
                  #FFC857 42% 67%,
                  #54A6E8 67% 85%,
                  #36B987 85% 100%
                )`,
              }}
            >
              <div className="categoryDonutCenter">
                <strong>{totalCategoryJobs}</strong>
                <span>Jobs</span>
              </div>
            </div>

            <div className="categoryLegend">
              {jobCategories.map((category) => (
                <div className="categoryLegendItem" key={category.name}>
                  <div>
                    <span
                      className="categoryLegendDot"
                      style={{ background: category.color }}
                    ></span>
                    <span>{category.name}</span>
                  </div>
                  <strong>{category.count}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="adminReportCard">
          <div className="adminReportCardHeader">
            <div>
              <h2>Hiring Performance</h2>
              <p>Current application outcomes.</p>
            </div>
          </div>

          <div className="hiringResults">
            {hiringResults.map((result) => (
              <div className="hiringResultItem" key={result.name}>
                <div className="hiringResultInfo">
                  <span>{result.name}</span>
                  <strong>{result.count}</strong>
                </div>

                <div className="hiringProgressTrack">
                  <div
                    className="hiringProgressBar"
                    style={{
                      width: `${(result.count / totalHiringResults) * 100}%`,
                      background: result.color,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Activity */}
      <div className="adminReportCard adminActivityCard">
        <div className="adminReportCardHeader">
          <div>
            <h2>Recent Platform Activity</h2>
            <p>Latest events across TalentBridge.</p>
          </div>
        </div>

        <div className="reportActivityList">
          {activities.map((activity, index) => (
            <div className="reportActivityItem" key={index}>
              <div className="reportActivityIcon">{activity.icon}</div>

              <div className="reportActivityText">
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
              </div>

              <span className="reportActivityDate">{activity.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ReportsAnalytics;