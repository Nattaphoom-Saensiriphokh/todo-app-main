"use client";

import { useState } from "react";
import type { ITodo } from "../../types/iTodo";

interface Props {
  value: ITodo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, text: string) => void;
}

export default function TodoItem({
  value,
  onDelete,
  onToggle,
  onEdit,
}: Props) {

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(value.value);

  return (
    <div className={`todo ${value.isCompleted ? "done" : ""}`}>

      <input
        type="checkbox"
        checked={value.isCompleted}
        onChange={() => onToggle(value.id)}
      />

      {editing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <div className="content">
          <p>{value.value}</p>
          <small>{value.dueDate}</small>
        </div>
      )}

      {editing ? (
        <button
          onClick={() => {
            onEdit(value.id, text);
            setEditing(false);
          }}
        >
          Save
        </button>
      ) : (
        <button onClick={() => setEditing(true)}>
          Edit
        </button>
      )}

      <button onClick={() => onDelete(value.id)}>
        Delete
      </button>

    </div>
  );
}