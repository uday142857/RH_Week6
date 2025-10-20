import React, { useRef, useState } from "react";
import "./ToDo.css";

function ToDo() {
  const inputFocus = useRef(null);
  const [add, setAdd] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addData = () => {
    if (add.trim() === "") return;
    if (editIndex !== null) {
      setData(
        data.map((ele, index) => {
          return index === editIndex ? add : ele;
        })
      );
      setEditIndex(null);
      setAdd("");
    } else {
      setData([...data, add]);
      setAdd("");
    }
  };
  const editItem = (index) => {
    setEditIndex(index);
    setAdd(data[index]);
    inputFocus.current.focus();
  };

  const removeData = (index) => {
    setData((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <div className="main">
      <div className="top">
        <h1>TODO LIST</h1>
        <input
          type="text"
          value={add}
          ref={inputFocus}
          onChange={(e) => {
            setAdd(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addData();
            }
          }}
          placeholder="Add List"
        />
        <button onClick={addData}>Add</button>
      </div>

      <div className="list">
        {data.map((ele, index) => {
          return (
            <div className="litem">
              <div className="data">
                <h4>{ele}</h4>
              </div>
              <div className="bt">
                <input type="checkbox" />
                <button
                  onClick={() => {
                    editItem(index);
                  }}
                >
                  <i class="bi bi-pencil-square"></i>
                </button>
                <button
                  onClick={() => {
                    removeData(index);
                  }}
                >
                  <i class="bi bi-trash3-fill"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ToDo;
