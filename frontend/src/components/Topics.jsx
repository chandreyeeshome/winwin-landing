import { useState, useContext } from "react";
import TopicCard from "./TopicCard";
import { AppContext } from "../context/AppContext";

export default function Topics() {
  const [topics] = useState(["React", "DSA", "Blockchain"]);
  const { selectedTopic } = useContext(AppContext);

  return (
    <div className="container">
      <h2>Topics</h2>

      <div className="card-container">
        {topics.map((t, i) => (
          <TopicCard key={i} topic={t} />
        ))}
      </div>

      {selectedTopic && (
        <p className="selected">Selected: {selectedTopic}</p>
      )}
    </div>
  );
}