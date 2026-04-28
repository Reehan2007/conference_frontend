import { useEffect, useState } from "react";
import { getConferences } from "./api";

export default function Conference() {
  const [conferences, setConferences] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getConferences();
    setConferences(data);
  };

  return (
    <div>
      <h2>All Conferences</h2>

      <ul>
        {conferences.map((c) => (
          <li key={c.id}>
            <b>{c.title}</b> | {c.location} | {c.date}
          </li>
        ))}
      </ul>
    </div>
  );
}