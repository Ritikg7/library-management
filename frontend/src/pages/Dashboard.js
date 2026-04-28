import { useEffect, useState } from "react";
import api from "../api/api";

export default function Dashboard() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then(res => setBooks(res.data));
  }, []);

  const issue = async (id) => {
    await api.post("/transactions/issue", {
      bookId: id,
      userId: "USER_ID"
    });
    alert("Issued");
  };

  return (
    <div>
      {books.map(b => (
        <div key={b._id}>
          {b.name} - {b.author}
          <button onClick={()=>issue(b._id)}>Issue</button>
        </div>
      ))}
    </div>
  );
}