import { useState } from "react";
import { TOPICS } from "./topics";
function SessionForm({ onAdd }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [minutes, setMinutes] = useState("");

  
  function handleSubmit(e) {
    e.preventDefault();
    if (Number(minutes)<=0)
        return ;
    onAdd({id:Date.now(),topic,minutes:Number(minutes)});
    setMinutes("");
  }

  return (
    <form onSubmit={handleSubmit}>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            {TOPICS.map((t) => (
                <option key={t} value={t}>{t}</option>
            ))}
        </select>
      <input type="number" placeholder="Minutes" value={minutes}
      onChange={(e)=> setMinutes(Number(e.target.value))}></input>
      <button type="submit">Add</button>
    </form>
  );
}

export default SessionForm;