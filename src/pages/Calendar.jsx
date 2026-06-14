import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function CalendarPage() {
  const [date, setDate] = useState(new Date());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div>
      <h2 style={{ color: "white" }}>Calendar</h2>

      <div style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
        <Calendar
          onChange={setDate}
          value={date}
          tileDisabled={({ date }) => date < today}
          tileClassName={({ date }) =>
            date < today ? "past-date" : null
          }
        />
      </div>
    </div>
  );
}

export default CalendarPage;