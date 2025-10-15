import React, { useState } from "react";

function Calendar() {
  // 1️⃣ useState to store selected date
  const [selectedDate, setSelectedDate] = useState(null);

  // 2️⃣ Predefined event list
  const events = {
    "2025-10-15": "Internal Practical Exam",
    "2025-10-18": "Project Submission",
    "2025-10-20": "Holiday",
    "2025-10-25": "Team Presentation",
  };

  // 3️⃣ Get current month and year
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthName = today.toLocaleString("default", { month: "long" });

  // 4️⃣ Create array for current month's days
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // 5️⃣ Handle user clicking a date
  const handleDateClick = (day) => {
    const formatted = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;
    setSelectedDate(formatted);
  };

  return (
    <div style={styles.container}>
      <h2>📅 Interactive Calendar with Event Display</h2>
      <h3>
        {monthName} {year}
      </h3>

      {/* 6️⃣ Calendar Display */}
      <div style={styles.calendar}>
        {days.map((day) => (
          <div
            key={day}
            style={{
              ...styles.day,
              backgroundColor:
                selectedDate &&
                selectedDate.endsWith(`-${String(day).padStart(2, "0")}`)
                  ? "#0e8cc7ff"
                  : "#e51212ff",
            }}
            onClick={() => handleDateClick(day)}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 7️⃣ Event Display */}
      {selectedDate && (
        <div style={styles.eventBox}>
          <h4>Selected Date: {selectedDate}</h4>
          <p>
            {events[selectedDate]
              ? `Event: ${events[selectedDate]}`
              : "No event scheduled for this date."}
          </p>
        </div>
      )}
    </div>
  );
}

// 8️⃣ Inline CSS styles
const styles = {
  container: {
    fontFamily: "Arial",
    textAlign: "center",
    padding: "20px",
  },
  calendar: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "10px",
    maxWidth: "400px",
    margin: "auto",
  },
  day: {
    border: "1px solid o
    #c41717ff",
    borderRadius: "8px",
    padding: "10px",
    cursor: "pointer",
    transition: "0.2s",
  },
  eventBox: {
    marginTop: "20px",
    border: "1px solid #e21212ff",
    borderRadius: "8px",
    backgroundColor: "#d02121ff",
    padding: "10px",
  },
};

export default Calendar;
