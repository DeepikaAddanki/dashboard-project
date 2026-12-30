function SessionList({ sessions, onDelete }) {
  if (sessions.length === 0) {
    return <p>No sessions</p>;
  }
  return (
    <ul>
      {sessions.map((s) => (
        <li key={s.id}>
          {s.topic} - {s.minutes} min
        </li>
      ))}
    </ul>
  );
}

export default SessionList;