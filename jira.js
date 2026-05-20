import React, { useState } from "react";

export default function App() {
  return <JiraLanesDemo />;
}

// -------------------------------

// Initial Data (DO NOT MODIFY)

// -------------------------------

const initialLanes = [
  {
    id: 0,

    title: "To Do",

    tickets: [
      { id: "T-1", title: "Setup project" },

      { id: "T-2", title: "Create components" },
    ],
  },

  {
    id: 1,

    title: "In Progress",

    tickets: [{ id: "T-3", title: "Implement logic" }],
  },

  {
    id: 2,

    title: "Done",

    tickets: [],
  },
];

function JiraLanesDemo() {
  const [lanes, setLanes] = useState(initialLanes);

  // const moveTicket = (fromLaneIndex, toLaneIndex, ticket) => {
  //   console.log(fromLaneIndex, toLaneIndex, ticket);
  //   console.log(lanes);
  //   const pickupItem = lanes.filter((item) => item.id === fromLaneIndex);
  //   const _ticket = pickupItem[0].tickets?.find((el) => el.id === ticket.id);
  //   // console.log("---", a);

  //   setLanes((prev) => {
  //     prev[fromLaneIndex].slice(()=>{
        
  //     });
      
  //   });

  //   // ---------------------------------
  //   // TODO: IMPLEMENT THIS FUNCTION
  //   // ---------------------------------
  // };


  const moveTicket = (fromLaneIndex, toLaneIndex, ticket) => {
  // Prevent invalid movement
  if (toLaneIndex < 0 || toLaneIndex >= lanes.length) {
    return;
  }

  setLanes((prevLanes) => {
    // Create deep copy of lanes
    const updatedLanes = prevLanes.map((lane) => ({
      ...lane,
      tickets: [...lane.tickets],
    }));

    // Remove ticket from source lane
    updatedLanes[fromLaneIndex].tickets =
      updatedLanes[fromLaneIndex].tickets.filter(
        (t) => t.id !== ticket.id
      );

    // Add ticket to target lane
    updatedLanes[toLaneIndex].tickets.push(ticket);

    return updatedLanes;
  });
};

  return (
    <div style={styles.board}>
      {lanes.map((lane, laneIndex) => (
        <div key={lane.id} style={styles.lane}>
          <h3 style={styles.laneTitle}>{lane.title}</h3>{" "}
          {lane.tickets.map((ticket) => (
            <div key={ticket.id} style={styles.ticket}>
              <div style={styles.ticketTitle}>{ticket.title}</div>{" "}
              <div style={styles.actions}>
                {" "}
                <button
                  style={styles.button}
                  onClick={() => moveTicket(laneIndex, laneIndex - 1, ticket)}
                >
                  Previous{" "}
                </button>{" "}
                <button
                  style={styles.button}
                  onClick={() => moveTicket(laneIndex, laneIndex + 1, ticket)}
                >
                  Next{" "}
                </button>
              </div>{" "}
            </div>
          ))}{" "}
        </div>
      ))}
    </div>
  );
}

// -------------------------------

// Styles (Provided)

// -------------------------------

const styles = {
  board: {
    display: "flex",

    gap: "16px",

    padding: "20px",

    background: "#f4f5f7",

    minHeight: "100vh",
  },

  lane: {
    flex: 1,

    background: "#ffffff",

    borderRadius: "8px",

    padding: "12px",

    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },

  laneTitle: {
    marginBottom: "12px",

    fontSize: "16px",

    fontWeight: "600",
  },

  ticket: {
    background: "#fafbfc",

    border: "1px solid #dfe1e6",

    borderRadius: "6px",

    padding: "10px",

    marginBottom: "10px",
  },

  ticketTitle: {
    marginBottom: "8px",

    fontWeight: "500",
  },

  actions: {
    display: "flex",

    justifyContent: "space-between",
  },

  button: {
    padding: "4px 8px",

    fontSize: "12px",

    cursor: "pointer",
  },
};

// ================================

// INTERVIEW CODING ASSIGNMENT

// ================================

// Title: Implement Ticket Navigation in a JIRA‑Style Board

//

// Problem Statement:

// You are given a basic JIRA-like board with lanes and initial tickets.

// The UI and styling are already implemented.

//

// Your task is to implement the logic that allows tickets to move

// between lanes using "Previous" and "Next" buttons.

//

// Requirements:

// 1. Clicking "Next" should move the ticket to the next lane.

// 2. Clicking "Previous" should move the ticket to the previous lane.

// 3. Update state immutably (do NOT mutate existing state).

// 4. Buttons should respect disabled state (already handled in UI).

//

// Constraints:

// - Use React only (no external UI libraries)

// - Functional components only

// - Focus on clean, readable logic

//

// Time Expectation: 20–30 minutes

—————————
import React, { useState } from "react";

export default function App() {
  return <JiraLanesDemo />;
}

// -------------------------------

// Initial Data (DO NOT MODIFY)

// -------------------------------

const initialLanes = [
  {
    id: 0,

    title: "To Do",

    tickets: [
      { id: "T-1", title: "Setup project" },

      { id: "T-2", title: "Create components" },
    ],
  },

  {
    id: 1,

    title: "In Progress",

    tickets: [{ id: "T-3", title: "Implement logic" }],
  },

  {
    id: 2,

    title: "Done",

    tickets: [],
  },
];

function JiraLanesDemo() {
  const [lanes, setLanes] = useState(initialLanes);

const moveTicket = (fromLaneIndex, toLaneIndex, ticket) => {
  // Prevent invalid movement
  if (toLaneIndex < 0 || toLaneIndex >= lanes.length) {
    return;
  }

  setLanes((prevLanes) => {
    // Create deep copy of lanes
    const updatedLanes = prevLanes.map((lane) => ({
      ...lane,
      tickets: [...lane.tickets],
    }));

    // Remove ticket from source lane
    updatedLanes[fromLaneIndex].tickets =
      updatedLanes[fromLaneIndex].tickets.filter(
        (t) => t.id !== ticket.id
      );

    // Add ticket to target lane
    updatedLanes[toLaneIndex].tickets.push(ticket);

    return updatedLanes;
  });
};

  return (
    <div style={styles.board}>
      {lanes.map((lane, laneIndex) => (
        <div key={lane.id} style={styles.lane}>
          <h3 style={styles.laneTitle}>{lane.title}</h3>{" "}
          {lane.tickets.map((ticket) => (
            <div key={ticket.id} style={styles.ticket}>
              <div style={styles.ticketTitle}>{ticket.title}</div>{" "}
              <div style={styles.actions}>
                {" "}
                <button
                  style={styles.button}
                  onClick={() => moveTicket(laneIndex, laneIndex - 1, ticket)}
                >
                  Previous{" "}
                </button>{" "}
                <button
                  style={styles.button}
                  onClick={() => moveTicket(laneIndex, laneIndex + 1, ticket)}
                >
                  Next{" "}
                </button>
              </div>{" "}
            </div>
          ))}{" "}
        </div>
      ))}
    </div>
  );
}

// -------------------------------

// Styles (Provided)

// -------------------------------

const styles = {
  board: {
    display: "flex",

    gap: "16px",

    padding: "20px",

    background: "#f4f5f7",

    minHeight: "100vh",
  },

  lane: {
    flex: 1,

    background: "#ffffff",

    borderRadius: "8px",

    padding: "12px",

    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },

  laneTitle: {
    marginBottom: "12px",

    fontSize: "16px",

    fontWeight: "600",
  },

  ticket: {
    background: "#fafbfc",

    border: "1px solid #dfe1e6",

    borderRadius: "6px",

    padding: "10px",

    marginBottom: "10px",
  },

  ticketTitle: {
    marginBottom: "8px",

    fontWeight: "500",
  },

  actions: {
    display: "flex",

    justifyContent: "space-between",
  },

  button: {
    padding: "4px 8px",

    fontSize: "12px",

    cursor: "pointer",
  },
};

// ================================

// INTERVIEW CODING ASSIGNMENT

// ================================

// Title: Implement Ticket Navigation in a JIRA‑Style Board

//

// Problem Statement:

// You are given a basic JIRA-like board with lanes and initial tickets.

// The UI and styling are already implemented.

//

// Your task is to implement the logic that allows tickets to move

// between lanes using "Previous" and "Next" buttons.

//

// Requirements:

// 1. Clicking "Next" should move the ticket to the next lane.

// 2. Clicking "Previous" should move the ticket to the previous lane.

// 3. Update state immutably (do NOT mutate existing state).

// 4. Buttons should respect disabled state (already handled in UI).

//

// Constraints:

// - Use React only (no external UI libraries)

// - Functional components only

// - Focus on clean, readable logic

//

// Time Expectation: 20–30 minutes

