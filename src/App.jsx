import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [items, setItems] = useState([
    { id: 1, label: "Item A" },
    { id: 2, label: "Item B" },
    { id: 3, label: "Item C" },
  ]);

  const moveItem = (fromIndex, toIndex) => {
    setItems((prev) => {
      if (toIndex < 0 || toIndex >= prev.length) return prev;

      const updated = [...prev];
      const [movedItem] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, movedItem);
      console.log(updated);

      return updated;
    });
  };

  return (
    // <ul>
    //   {items.map((item, index) => (
    //     <li key={item.id} style={{ display: "flex", gap: "8px" }}>
    //       <span>{item.label}</span>

    //       <button
    //         onClick={() => moveItem(index, index - 1)}
    //         disabled={index === 0}
    //       >
    //         ↑
    //       </button>

    //       <button
    //         onClick={() => moveItem(index, index + 1)}
    //         disabled={index === items.length - 1}
    //       >
    //         ↓
    //       </button>
    //     </li>
    //   ))}
    // </ul>

    <ul style={{ listStyle: "none", padding: 0 }}>
      <AnimatePresence>
        {items.map((item, index) => (
          <motion.li
            key={item.id}
            layout
            initial={{ opacity: 0, y: 150 }}
            animate={{ opacity: 1, y: 0 }}
            // exit={{ opacity: 0, y: -50 }}
            // transition={{ type: "tween", stiffness: 400, damping: 30 }}
            transition={{ type: "tween", duration: 1, allowReorder: false }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px",
              marginBottom: "8px",
              // background: "#f5f5f5",
              borderRadius: "6px",
            }}
          >
            <span style={{ flex: 1 }}>{item.label}</span>

            <button
              onClick={() => moveItem(index, index - 1)}
              disabled={index === 0}
            >
              ↑
            </button>

            <button
              onClick={() => moveItem(index, index + 1)}
              disabled={index === items.length - 1}
            >
              ↓
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export default App;
