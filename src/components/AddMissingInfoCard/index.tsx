import React, { useState } from "react";
import "./styles.scss";
import type { Props } from "./types";

const AddMissingInfoCard: React.FC<Props> = ({ onSave }) => {
  const [input, setInput] = useState("");

  const handleSave = () => {
    if (input.trim().length) {
      onSave(input.trim());
      setInput("");
    }
  };

  return (
    <div className="addMissingInfoCard">
      <p className="title">Add missing information</p>
      <div className="inputRow">
        <div className="inputContainer">
          <input
            type="text"
            placeholder="Add missing information"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <button className="saveBtn" onClick={handleSave}>
          Save
        </button>
      </div>
    </div>
  );
};

export default AddMissingInfoCard;
