import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MeetingRequests() {
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      candidateId: 1,
      candidate: "Sophia Williams",
      email: "sophia@example.com",
      job: "Frontend Developer",
      date: "2026-12-26",
      time: "10:00",
      message:
        "I would like to discuss the job opportunity and learn more about your company.",
      status: "Pending",
    },
    {
      id: 2,
      candidateId: 2,
      candidate: "Daniel Smith",
      email: "daniel@example.com",
      job: "Frontend Developer",
      date: "2026-12-27",
      time: "12:30",
      message:
        "I am interested in discussing my technical experience and the position.",
      status: "Approved",
    },
    {
      id: 3,
      candidateId: 3,
      candidate: "Emma Johnson",
      email: "emma@example.com",
      job: "Graphic Designer",
      date: "2026-12-28",
      time: "14:00",
      message:
        "I would appreciate the opportunity to introduce my design portfolio.",
      status: "Rejected",
    },
  ]);

  const [selectedMessage, setSelectedMessage] = useState(null);

  const navigate = useNavigate();

  const handleMeetingStatus = (id, newStatus) => {
    setMeetings((prevMeetings) =>
      prevMeetings.map((meeting) =>
        meeting.id === id ? { ...meeting, status: newStatus } : meeting,
      ),
    );
  };

  return (
    <div className="meetingRequestsPage">
      <div className="meetingStats">
        <div className="meetingStatCard">
          <h3>Total Requests</h3>
          <span>{meetings.length}</span>
        </div>

        <div className="meetingStatCard">
          <h3>Pending</h3>
          <span>{meetings.filter((m) => m.status === "Pending").length}</span>
        </div>

        <div className="meetingStatCard">
          <h3>Approved</h3>
          <span>{meetings.filter((m) => m.status === "Approved").length}</span>
        </div>

        <div className="meetingStatCard">
          <h3>Rejected</h3>
          <span>{meetings.filter((m) => m.status === "Rejected").length}</span>
        </div>
      </div>

      <div className="meetingTableContainer">
        <h3>All Meeting Requests</h3>

        <table className="meetingTable">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Job Position</th>
              <th>Meeting Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {meetings.map((meeting) => (
              <tr key={meeting.id}>
                <td>
                  <div className="meetingCandidateInfo">
                    <strong>{meeting.candidate}</strong>
                    <span>{meeting.email}</span>
                  </div>
                </td>

                <td>{meeting.job}</td>

                <td>{meeting.date}</td>

                <td>{meeting.time}</td>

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
                      className="viewMessageButton"
                      onClick={() => setSelectedMessage(meeting)}
                    >
                      View Message
                    </button>
                    <button
                      className="viewMeetingProfileButton"
                      onClick={() =>
                        navigate(`/job-seekers/${meeting.candidateId}`, {
                          state: {
                            from: "/company-dashboard",
                            section: "Meeting Requests",
                          },
                        })
                      }
                    >
                      View Profile
                    </button>
                    {meeting.status === "Pending" ? (
                      <>
                        <button
                          className="approveMeetingButton"
                          onClick={() =>
                            handleMeetingStatus(meeting.id, "Approved")
                          }
                        >
                          Accept
                        </button>

                        <button
                          className="rejectMeetingButton"
                          onClick={() =>
                            handleMeetingStatus(meeting.id, "Rejected")
                          }
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="meetingActionCompleted">
                        {meeting.status === "Approved"
                          ? "Request Approved"
                          : "Request Rejected"}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedMessage && (
        <div className="messageModalOverlay">
          <div className="messageModal">
            <button
              className="closeMessageModal"
              onClick={() => setSelectedMessage(null)}
            >
              ×
            </button>

            <h3>Meeting Request Message</h3>

            <p className="messageCandidateName">
              From: {selectedMessage.candidate}
            </p>

            <p className="messageJobName">Position: {selectedMessage.job}</p>

            <div className="messageContent">{selectedMessage.message}</div>

            <button
              className="closeMessageButton"
              onClick={() => setSelectedMessage(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MeetingRequests;
