// App.jsx
import React, { useState } from "react";
import "./App.css";

function App() {
  const [groceryList, setGroceryList] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAddItem = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed && !groceryList.includes(trimmed)) {
      setGroceryList([...groceryList, trimmed]);
    }
    setInputValue("");
  };

  const handleRemoveItem = (item) => {
    setGroceryList(groceryList.filter((i) => i !== item));
  };

  const updateSuggestions = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ groceryList })
      });

      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  return (
    <div className="app">
      <div className="panel">
        <h2>Grocery List</h2>
        <div className="list-container">
          {groceryList.map((item, index) => (
            <div className="list-item" key={index}>
              {item}
              <button className="remove-btn" onClick={() => handleRemoveItem(item)}>
                x
              </button>
            </div>
          ))}
        </div>
        <form className="add-bar" onSubmit={handleAddItem}>
          <input
            type="text"
            placeholder="Add item..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </form>
      </div>

      <div className="panel">
        <h2>Suggested Items</h2>
        <div className="list-container">
          {suggestions.map((item, index) => (
            <div className="list-item" key={index}>
              {item}
            </div>
          ))}
        </div>
        <button className="update-btn" onClick={updateSuggestions}>
          Update Suggestions
        </button>
      </div>
    </div>
  );
}

export default App;