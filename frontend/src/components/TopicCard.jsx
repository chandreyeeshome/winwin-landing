import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function TopicCard({ topic }) {
  const { setSelectedTopic } = useContext(AppContext);

  return (
    <div className="card" onClick={() => setSelectedTopic(topic)}>
      <h3>{topic}</h3>
    </div>
  );
}