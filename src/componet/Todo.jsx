import React, { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // null means not in edit mode

  const addTodo = () => {
    if (todo.trim() === "") return;

    if (editIndex !== null) {
      // update mode
      const updatedList = [...todoList];
      updatedList[editIndex] = todo.trim();
      setTodoList(updatedList);
      setEditIndex(null);
    } else {
      // add mode
      setTodoList([...todoList, todo.trim()]);
    }

    setTodo(""); // clear input after add/update
  };

  const removeTodo = (index) => {
    const updatedTodos = todoList.filter((_, i) => i !== index);
    setTodoList(updatedTodos);

    // cancel edit mode if deleted item was being edited
    if (editIndex === index) {
      setTodo("");
      setEditIndex(null);
    }
  };

  const startEdit = (index) => {
    setTodo(todoList[index]);
    setEditIndex(index);
  };

  const styles = {
    container: {
      maxWidth: "500px",
      margin: "50px auto",
      padding: "30px",
      borderRadius: "10px",
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      fontFamily: "Segoe UI, sans-serif",
    },
    header: {
      textAlign: "center",
      color: "#333",
      marginBottom: "20px",
    },
    inputGroup: {
      display: "flex",
      gap: "10px",
      marginBottom: "20px",
    },
    input: {
      flex: 1,
      padding: "10px",
      fontSize: "16px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    addButton: {
      padding: "10px 20px",
      fontSize: "16px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    listItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px",
      backgroundColor: "#f9f9f9",
      border: "1px solid #ddd",
      borderRadius: "5px",
      marginBottom: "10px",
    },
    btnGroup: {
      display: "flex",
      gap: "10px",
    },
    deleteButton: {
      padding: "5px 10px",
      fontSize: "14px",
      backgroundColor: "#dc3545",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    updateButton: {
      padding: "5px 10px",
      fontSize: "14px",
      backgroundColor: "#ffc107",
      color: "#000",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>📝 Todo List</h2>

      <div style={styles.inputGroup}>
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Enter a task"
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addButton}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todoList.map((item, index) => (
          <li key={index} style={styles.listItem}>
            <span>{item}</span>
            <div style={styles.btnGroup}>
              <button onClick={() => startEdit(index)} style={styles.updateButton}>
                Update
              </button>
              <button onClick={() => removeTodo(index)} style={styles.deleteButton}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
