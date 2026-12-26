import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function BrowseJobs() {
  const navigate = useNavigate();

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      category: "Technology",
      location: "Beirut",
      type: "Full Time",
      level: "Entry Level",
      salary: "$1,200 – $1,800 / month",
      description: "Build modern and responsive web applications using React.",
      postedDate: "2026-12-19",
    },
    {
      id: 2,
      title: "Graphic Designer",
      company: "Creative Studio",
      category: "Design",
      location: "Tyre",
      type: "Part Time",
      level: "Entry Level",
      salary: "$500 – $800 / month",
      description: "Create attractive visual designs for different brands.",
      postedDate: "2026-12-15",
    },
    {
      id: 3,
      title: "Marketing Specialist",
      company: "Growth Agency",
      category: "Marketing",
      location: "Remote",
      type: "Full Time",
      level: "Mid Level",
      salary: "$1,000 – $1,500 / month",
      description: "Develop marketing strategies and manage digital campaigns.",
      postedDate: "2026-12-17",
    },
    {
      id: 4,
      title: "Software Engineer",
      company: "Innovate Tech",
      category: "Technology",
      location: "Beirut",
      type: "Full Time",
      level: "Mid Level",
      salary: "$1,500 – $2,000 / month",
      description: "Work on innovative software solutions and applications.",
      postedDate: "2026-12-10",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || job.category === selectedCategory;

    const matchesLocation =
      selectedLocation === "" || job.location === selectedLocation;

    const matchesType = selectedType === "" || job.type === selectedType;

    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.postedDate) - new Date(a.postedDate);
    }

    if (sortOrder === "oldest") {
      return new Date(a.postedDate) - new Date(b.postedDate);
    }

    return 0;
  });

  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);

  const startIndex = (currentPage - 1) * jobsPerPage;

  const currentJobs = sortedJobs.slice(startIndex, startIndex + jobsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedLocation, selectedType, sortOrder]);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("Thank you! You have successfully subscribed.");
    setEmail("");
  };
  const handleSaveJob = (job) => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");

    const alreadySaved = savedJobs.some((savedJob) => savedJob.id === job.id);

    if (alreadySaved) {
      alert("This job is already saved.");
      return;
    }

    const updatedJobs = [...savedJobs, job];

    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));

    alert("Job saved successfully!");
  };

  return (
    <div className="browseJobsPage">
      {/* Browse Jobs Hero */}
      <section className="browseJobsHero">
        <h1>
          Find Your Next <span>Opportunity</span>
        </h1>

        <p>Discover jobs that match your skills, interests, and ambitions.</p>
      </section>

      {/* Job Listings Section */}
      <section className="browseJobsContent">
        <div className="jobsHeader">
          <div>
            <h2>Latest Job Opportunities</h2>
            <p>Explore opportunities that match your career goals.</p>
          </div>

          <select
            className="sortJobs"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="newest">Most Recent</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <div className="jobSearch">
          <input
            type="text"
            placeholder="Job title, keyword, or company"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button type="button">Search Jobs</button>
        </div>

        {/* Job Filters */}
        <div className="jobFilters">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Business">Business</option>
            <option value="Education">Education</option>
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="Beirut">Beirut</option>
            <option value="Tyre">Tyre</option>
            <option value="Remote">Remote</option>
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("");
              setSelectedLocation("");
              setSelectedType("");
              setSortOrder("newest");
            }}
          >
            Reset Filters
          </button>
        </div>

        {/* Job Cards */}

        <div className="browseJobsGrid">
          {sortedJobs.length > 0 ? (
            currentJobs.map((job) => (
              <div className="browseJobCard" key={job.id}>
                <span className="jobCategory">{job.category}</span>

                <h3>{job.title}</h3>

                <p className="jobCompany">{job.company}</p>

                <p>
                  {job.location} · {job.type} · {job.level}
                </p>

                <p className="jobSalary">{job.salary}</p>

                <p>{job.description}</p>

                <button
                  type="button"
                  className="saveJobBtn"
                  onClick={() => handleSaveJob(job)}
                >
                  ♡ Save Job
                </button>
                
                <div className="jobCardActions">
                  <button
                    type="button"
                    className="viewJobButton"
                    onClick={() => navigate(`/jobs/${job.id}`)}
                  >
                    View Details
                  </button>

                  <button
                    type="button"
                    className="viewCompanyButton"
                    onClick={() => navigate(`/company/${job.companyId || 1}`)}
                  >
                    View Company Profile
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="noJobsMessage">
              No jobs found. Try changing your search or filters.
            </p>
          )}
        </div>

        {/* Pagination */}
        <div className="jobsPagination">
          <button
            type="button"
            className="paginationArrow"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              type="button"
              key={index + 1}
              className={currentPage === index + 1 ? "activePage" : ""}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            type="button"
            className="paginationArrow"
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      </section>

      {/* Job Alerts Section */}
      <section className="jobAlertsSection">
        <div className="jobAlertsContent">
          <h2>Never Miss an Opportunity!</h2>

          <p>
            Stay updated with the latest job opportunities. Get notified when
            new positions matching your interests become available.
          </p>

          <div className="jobAlertsForm">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
            />

            <button type="button" onClick={handleSubscribe}>
              Get Job Alerts
            </button>
          </div>

          {message && <p className="jobAlertsMessage">{message}</p>}
        </div>
      </section>
    </div>
  );
}

export default BrowseJobs;
