import { useState } from "react";

function MeetingRequestsManagement() {
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      candidate: "Sarah Ahmad",
      email: "sarah@gmail.com",
      company: "Tech Solutions",
      job: "Frontend Developer",
      date: "2026-12-28",
      time: "10:00 AM",
      type: "Online",
      location: "Google Meet",
      status: "Pending",
      notes: "Initial interview to discuss technical skills and experience.",
    },
    {
      id: 2,
      candidate: "Mohammad Ali",
      email: "mohammad@gmail.com",
      company: "Creative Studio",
      job: "UI/UX Designer",
      date: "2026-12-29",
      time: "12:30 PM",
      type: "In Person",
      location: "Beirut, Lebanon",
      status: "Confirmed",
      notes: "Portfolio review and discussion about the design role.",
    },
    {
      id: 3,
      candidate: "Lara Hassan",
      email: "lara@gmail.com",
      company: "Future Tech",
      job: "Marketing Assistant",
      date: "2026-12-20",
      time: "09:00 AM",
      type: "Online",
      location: "Microsoft Teams",
      status: "Completed",
      notes: "First-round interview.",
    },
    {
      id: 4,
      candidate: "Omar Khalil",
      email: "omar@gmail.com",
      company: "Digital Systems",
      job: "Software Engineer",
      date: "2026-12-30",
      time: "02:00 PM",
      type: "Online",
      location: "Google Meet",
      status: "Pending",
      notes: "Technical interview with the development team.",
    },
    {
      id: 5,
      candidate: "Maya Ibrahim",
      email: "maya@gmail.com",
      company: "Global Education",
      job: "Primary School Teacher",
      date: "2026-12-22",
      time: "11:00 AM",
      type: "In Person",
      location: "Tyre, Lebanon",
      status: "Cancelled",
      notes: "Interview request cancelled by the company.",
    },
    {
      id: 6,
      candidate: "Karim Nasser",
      email: "karim@gmail.com",
      company: "Creative Studio",
      job: "Graphic Designer",
      date: "2026-12-31",
      time: "01:00 PM",
      type: "Online",
      location: "Google Meet",
      status: "Confirmed",
      notes: "Discussion about previous projects and creative skills.",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const totalMeetings = meetings.length;
  const pendingMeetings = meetings.filter(
    (meeting) => meeting.status === "Pending"
  ).length;
  const confirmedMeetings = meetings.filter(
    (meeting) => meeting.status === "Confirmed"
  ).length;
  const completedMeetings = meetings.filter(
    (meeting) => meeting.status === "Completed"
  ).length;

  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch =
      meeting.candidate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.job.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || meeting.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateMeetingStatus = (id, newStatus) => {
    setMeetings((previousMeetings) =>
      previousMeetings.map((meeting) =>
        meeting.id === id ? { ...meeting, status: newStatus } : meeting
      )
    );

    setSelectedMeeting((previousMeeting) =>
      previousMeeting?.id === id
        ? { ...previousMeeting, status: newStatus }
        : previousMeeting
    );
  };

  const deleteMeeting = (id) => {
    if (window.confirm("Are you sure you want to delete this meeting request?")) {
      setMeetings((previousMeetings) =>
        previousMeetings.filter((meeting) => meeting.id !== id)
      );
      setSelectedMeeting(null);
    }
  };

  return (
    <div className="adminMeetingManagement">
      {/* Statistics */}
      <div className="adminMeetingStats">
        <div className="adminMeetingStat">
          <div className="statIcon purple">▦</div>
          <div>
            <p>Total Meetings</p>
            <h2>{totalMeetings}</h2>
          </div>
        </div>

        <div className="adminMeetingStat">
          <div className="statIcon yellow">◷</div>
          <div>
            <p>Pending Requests</p>
            <h2>{pendingMeetings}</h2>
          </div>
        </div>

        <div className="adminMeetingStat">
          <div className="statIcon blue">✓</div>
          <div>
            <p>Confirmed</p>
            <h2>{confirmedMeetings}</h2>
          </div>
        </div>

        <div className="adminMeetingStat">
          <div className="statIcon green">★</div>
          <div>
            <p>Completed</p>
            <h2>{completedMeetings}</h2>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="adminMeetingToolbar">
        <div className="adminMeetingSearch">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by candidate, company, or job..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Meetings Table */}
      <div className="adminMeetingTableContainer">
        <div className="adminMeetingTableHeader">
          <div>
            <h2>Meeting Requests</h2>
            <p>Review and manage meetings between candidates and companies.</p>
          </div>
          <span>{filteredMeetings.length} meetings</span>
        </div>

        <div className="adminMeetingTableScroll">
          <table className="adminMeetingTable">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Company & Job</th>
                <th>Date & Time</th>
                <th>Meeting Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMeetings.length > 0 ? (
                filteredMeetings.map((meeting) => (
                  <tr key={meeting.id}>
                    <td>
                      <div className="meetingCandidate">
                        <div className="meetingCandidateAvatar">
                          {meeting.candidate.charAt(0)}
                        </div>
                        <div>
                          <strong>{meeting.candidate}</strong>
                          <span>{meeting.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="meetingCompany">
                        <strong>{meeting.company}</strong>
                        <span>{meeting.job}</span>
                      </div>
                    </td>

                    <td>
                      <div className="meetingDate">
                        <strong>{meeting.date}</strong>
                        <span>{meeting.time}</span>
                      </div>
                    </td>

                    <td>
                      <span className="meetingType">{meeting.type}</span>
                    </td>

                    <td>
                      <span
                        className={`meetingStatus ${meeting.status.toLowerCase()}`}
                      >
                        {meeting.status}
                      </span>
                    </td>

                    <td>
                      <div className="meetingActions">
                        <button
                          className="meetingViewBtn"
                          onClick={() => setSelectedMeeting(meeting)}
                        >
                          View
                        </button>

                        {meeting.status === "Pending" && (
                          <button
                            className="meetingConfirmBtn"
                            onClick={() =>
                              updateMeetingStatus(meeting.id, "Confirmed")
                            }
                          >
                            Confirm
                          </button>
                        )}

                        {meeting.status === "Confirmed" && (
                          <button
                            className="meetingCompleteBtn"
                            onClick={() =>
                              updateMeetingStatus(meeting.id, "Completed")
                            }
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="meetingEmpty">
                    No meeting requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Meeting Details Modal */}
      {selectedMeeting && (
        <div
          className="adminMeetingModalOverlay"
          onClick={() => setSelectedMeeting(null)}
        >
          <div
            className="adminMeetingModal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="adminMeetingModalHeader">
              <div>
                <h2>Meeting Details</h2>
                <p>View and manage this meeting request.</p>
              </div>
              <button onClick={() => setSelectedMeeting(null)}>×</button>
            </div>

            <div className="adminMeetingDetails">
              <div>
                <span>Candidate</span>
                <strong>{selectedMeeting.candidate}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{selectedMeeting.email}</strong>
              </div>

              <div>
                <span>Company</span>
                <strong>{selectedMeeting.company}</strong>
              </div>

              <div>
                <span>Job Position</span>
                <strong>{selectedMeeting.job}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{selectedMeeting.date}</strong>
              </div>

              <div>
                <span>Time</span>
                <strong>{selectedMeeting.time}</strong>
              </div>

              <div>
                <span>Meeting Type</span>
                <strong>{selectedMeeting.type}</strong>
              </div>

              <div>
                <span>Location / Platform</span>
                <strong>{selectedMeeting.location}</strong>
              </div>

              <div>
                <span>Status</span>
                <span
                  className={`meetingStatus ${selectedMeeting.status.toLowerCase()}`}
                >
                  {selectedMeeting.status}
                </span>
              </div>

              <div className="meetingNotes">
                <span>Notes</span>
                <p>{selectedMeeting.notes}</p>
              </div>
            </div>

            <div className="adminMeetingModalActions">
              {selectedMeeting.status === "Pending" && (
                <>
                  <button
                    className="meetingConfirmBtn"
                    onClick={() =>
                      updateMeetingStatus(selectedMeeting.id, "Confirmed")
                    }
                  >
                    Confirm Meeting
                  </button>
                  <button
                    className="meetingCancelBtn"
                    onClick={() =>
                      updateMeetingStatus(selectedMeeting.id, "Cancelled")
                    }
                  >
                    Cancel Meeting
                  </button>
                </>
              )}

              {selectedMeeting.status === "Confirmed" && (
                <>
                  <button
                    className="meetingCompleteBtn"
                    onClick={() =>
                      updateMeetingStatus(selectedMeeting.id, "Completed")
                    }
                  >
                    Mark as Completed
                  </button>
                  <button
                    className="meetingCancelBtn"
                    onClick={() =>
                      updateMeetingStatus(selectedMeeting.id, "Cancelled")
                    }
                  >
                    Cancel Meeting
                  </button>
                </>
              )}

              <button
                className="meetingDeleteBtn"
                onClick={() => deleteMeeting(selectedMeeting.id)}
              >
                Delete Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MeetingRequestsManagement;