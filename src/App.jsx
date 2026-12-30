import { useState ,useEffect} from "react";
import SessionList from "./SessionList";
import SessionForm from "./sessionform";
import TopicChart from "./topicchart";
import "./App.css";
function App() {
  const [sessions, setSessions] = useState([
    { id: 1, topic: "DSA", minutes: 45 },
    { id: 2, topic: "React", minutes: 60 },
  ]);
  useEffect(() => {
    localStorage.setItem("sessions", JSON.stringify(sessions));
  }, [sessions]);
  function handleDelete(id) {
    setSessions(sessions.filter((session)=> session.id!==id));
  }
  function handleAdd(newSession){
    setSessions([...sessions,{id:newSession.id,topic:newSession.topic,minutes:newSession.minutes}])
  }
  function handleClearAll() {
    setSessions([]);
  }

  return (
    <div className="app">
      <h1>Study Session Logger</h1>
      <SessionList sessions={sessions} onDelete={handleDelete} />
      <SessionForm onAdd={handleAdd} />
      <TopicChart sessions={sessions} />
      {sessions.length > 0 && <button onClick={handleClearAll}>Clear all</button>}
    </div>
  );
}

export default App;