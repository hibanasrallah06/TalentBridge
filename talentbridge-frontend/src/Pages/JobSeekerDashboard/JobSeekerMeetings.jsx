
import { useState } from "react";

function JobSeekerMeetings() {
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      company: "Tech Solutions",
      position: "Frontend Developer",
      date: "2026-12-28",
      time: "10:00 AM",
      type: "Online",
      message:
        "We reviewed your profile and would like to schedule an interview to discuss this opportunity.",
      status: "Pending",
    },
    {
      id: 2,
      company: "Creative Studio",
      position: "UI/UX Designer",
      date: "2026-12-29",
      time: "12:30 PM",
      type: "In Person",
      message:
        "We were impressed by your portfolio and would love to meet you.",
      status: "Pending",
    },
    {
      id: 3,
      company: "Digital Systems",
      position: "Software Engineer",
      date: "2026-12-22",
      time: "02:00 PM",
      type: "Online",
      message: "We would like to discuss your application with our hiring team.",
      status: "Accepted",
    },
  ]);

  const handleMeetingResponse = (id, newStatus) => {
    setMeetings((previousMeetings) =>
      previousMeetings.map((meeting) =>
        meeting.id === id
          ? { ...meeting, status: newStatus }
          : meeting
      )
    );
  };

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const pendingMeetings = meetings.filter(
    (meeting) => meeting.status === "Pending"
  ).length;

  const acceptedMeetings = meetings.filter(
    (meeting) => meeting.status === "Accepted"
  ).length;

  const rejectedMeetings = meetings.filter(
    (meeting) => meeting.status === "Rejected"
  ).length;

  return (
    <div className="jobSeekerMeetingsPage">

      <div className="meetingsStats">
        <div className="meetingStatCard">
          <span className="meetingStatIcon">📩</span>
          <div>
            <h3>{meetings.length}</h3>
            <p>Total Requests</p>
          </div>
        </div>

        <div className="meetingStatCard">
          <span className="meetingStatIcon pendingMeetingIcon">⏳</span>
          <div>
            <h3>{pendingMeetings}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="meetingStatCard">
          <span className="meetingStatIcon acceptedMeetingIcon">✓</span>
          <div>
            <h3>{acceptedMeetings}</h3>
            <p>Accepted</p>
          </div>
        </div>

        <div className="meetingStatCard">
          <span className="meetingStatIcon rejectedMeetingIcon">✕</span>
          <div>
            <h3>{rejectedMeetings}</h3>
            <p>Rejected</p>
          </div>
        </div>
      </div>

      <div className="meetingsListSection">
        <div className="meetingsListHeader">
          <h3>Your Invitations</h3>
          <span>{meetings.length} requests</span>
        </div>

        {meetings.length === 0 ? (
          <div className="emptyMeetings">
            <div className="emptyMeetingsIcon">📅</div>
            <h3>No Meeting Requests Yet</h3>
            <p>
              When a company invites you for an interview, the invitation
              will appear here.
            </p>
          </div>
        ) : (
          <div className="meetingsGrid">
            {meetings.map((meeting) => (
              <div className="meetingCard" key={meeting.id}>
                <div className="meetingCardTop">
                  <div className="meetingCompanyIcon">
                    {meeting.company.charAt(0)}
                  </div>

                  <span
                    className={`meetingStatus ${meeting.status.toLowerCase()}`}
                  >
                    {meeting.status}
                  </span>
                </div>

                <h3>{meeting.position}</h3>
                <p className="meetingCompanyName">{meeting.company}</p>

                <div className="meetingDetails">
                  <p>
                    <span>📅</span> {formatDate(meeting.date)}
                  </p>
                  <p>
                    <span>🕒</span> {meeting.time}
                  </p>
                  <p>
                    <span>📍</span> {meeting.type}
                  </p>
                </div>

                <div className="meetingMessage">
                  <p>{meeting.message}</p>
                </div>

                {meeting.status === "Pending" && (
                  <div className="meetingActions">
                    <button
                      className="acceptMeetingBtn"
                      onClick={() =>
                        handleMeetingResponse(meeting.id, "Accepted")
                      }
                    >
                      Accept Invitation
                    </button>

                    <button
                      className="rejectMeetingBtn"
                      onClick={() =>
                        handleMeetingResponse(meeting.id, "Rejected")
                      }
                    >
                      Decline
                    </button>
                  </div>
                )}

                {meeting.status === "Accepted" && (
                  <div className="meetingResponseMessage acceptedResponse">
                    ✓ You accepted this invitation.
                  </div>
                )}

                {meeting.status === "Rejected" && (
                  <div className="meetingResponseMessage rejectedResponse">
                    ✕ You declined this invitation.
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default JobSeekerMeetings;
