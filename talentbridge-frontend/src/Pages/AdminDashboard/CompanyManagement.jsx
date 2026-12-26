
import { useState } from "react";

function CompanyManagement() {
  const [companies, setCompanies] = useState([
    {
      id: 1,
      name: "Tech Solutions",
      email: "hr@techsolutions.com",
      industry: "Information Technology",
      location: "Beirut, Lebanon",
      status: "Pending",
      joined: "Dec 20, 2026",
    },
    {
      id: 2,
      name: "Digital Systems",
      email: "contact@digitalsystems.com",
      industry: "Software Development",
      location: "Tyre, Lebanon",
      status: "Approved",
      joined: "Dec 18, 2026",
    },
    {
      id: 3,
      name: "Creative Studio",
      email: "hello@creativestudio.com",
      industry: "Design & Marketing",
      location: "Beirut, Lebanon",
      status: "Approved",
      joined: "Dec 15, 2026",
    },
    {
      id: 4,
      name: "Future Tech",
      email: "info@futuretech.com",
      industry: "Technology",
      location: "Saida, Lebanon",
      status: "Suspended",
      joined: "Dec 10, 2026",
    },
    {
      id: 5,
      name: "Global Education",
      email: "hr@globaleducation.com",
      industry: "Education",
      location: "Nabatieh, Lebanon",
      status: "Pending",
      joined: "Dec 08, 2026",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const updateStatus = (id, newStatus) => {
    setCompanies((previousCompanies) =>
      previousCompanies.map((company) =>
        company.id === id
          ? { ...company, status: newStatus }
          : company
      )
    );
  };

  const deleteCompany = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (confirmed) {
      setCompanies((previousCompanies) =>
        previousCompanies.filter((company) => company.id !== id)
      );
    }
  };

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || company.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = companies.filter(
    (company) => company.status === "Pending"
  ).length;

  const approvedCount = companies.filter(
    (company) => company.status === "Approved"
  ).length;

  const suspendedCount = companies.filter(
    (company) => company.status === "Suspended"
  ).length;

  return (
    <div className="companyManagement">

      {/* Statistics */}
      <div className="adminCompanyStats">
        <div className="adminCompanyStat">
          <span className="statIcon purple">▣</span>
          <div>
            <h3>{companies.length}</h3>
            <p>Total Companies</p>
          </div>
        </div>

        <div className="adminCompanyStat">
          <span className="statIcon yellow">◷</span>
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending Verification</p>
          </div>
        </div>

        <div className="adminCompanyStat">
          <span className="statIcon green">✓</span>
          <div>
            <h3>{approvedCount}</h3>
            <p>Approved Companies</p>
          </div>
        </div>

        <div className="adminCompanyStat">
          <span className="statIcon red">!</span>
          <div>
            <h3>{suspendedCount}</h3>
            <p>Suspended Accounts</p>
          </div>
        </div>
      </div>

      {/* Companies Table */}
      <div className="adminCompanyTableContainer">

        <div className="adminCompanyTableHeader">
          <div>
            <h2>Registered Companies</h2>
            <p>Review and manage company accounts.</p>
          </div>

          <span className="companyCount">
            {filteredCompanies.length} Companies
          </span>
        </div>

        {/* Search and Filter */}
        <div className="adminCompanyFilters">
          <div className="adminCompanySearch">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by company name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        {/* Table */}
        <div className="adminCompanyTableWrapper">
          <table className="adminCompanyTable">
            <thead>
              <tr>
                <th>Company</th>
                <th>Industry</th>
                <th>Location</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCompanies.map((company) => (
                <tr key={company.id}>
                  <td>
                    <div className="adminCompanyIdentity">
                      <div className="adminCompanyAvatar">
                        {company.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{company.name}</strong>
                        <p>{company.email}</p>
                      </div>
                    </div>
                  </td>

                  <td>{company.industry}</td>
                  <td>{company.location}</td>
                  <td>{company.joined}</td>

                  <td>
                    <span
                      className={`companyStatus ${company.status.toLowerCase()}`}
                    >
                      {company.status}
                    </span>
                  </td>

                  <td>
                    <div className="companyActions">
                      {company.status === "Pending" && (
                        <>
                          <button
                            className="approveCompany"
                            onClick={() =>
                              updateStatus(company.id, "Approved")
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="rejectCompany"
                            onClick={() =>
                              updateStatus(company.id, "Suspended")
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {company.status === "Approved" && (
                        <button
                          className="suspendCompany"
                          onClick={() =>
                            updateStatus(company.id, "Suspended")
                          }
                        >
                          Suspend
                        </button>
                      )}

                      {company.status === "Suspended" && (
                        <button
                          className="activateCompany"
                          onClick={() =>
                            updateStatus(company.id, "Approved")
                          }
                        >
                          Activate
                        </button>
                      )}

                      <button
                        className="deleteCompany"
                        onClick={() => deleteCompany(company.id)}
                        title="Delete company"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCompanies.length === 0 && (
            <div className="adminCompanyEmpty">
              <span>⌕</span>
              <h3>No companies found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CompanyManagement;
