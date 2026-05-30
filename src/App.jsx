import { useState } from "react";

function App() {
  const [input, setInput] = useState("");

  const [data, setData] = useState([
    "Placement drive tomorrow",
    "Results are out",
    "College event this week"
  ]);

  function addItem() {
    if (input === "") return;

    data.push(input);
    setData([...data]);
    setInput("");
  }

  return (
    <div>
      <h2>Campus Notifications</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="enter notification"
      />

      <button onClick={addItem}>add</button>

      <ul>
        {data.map((item, i) => {
          return <li key={i}>{item}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;