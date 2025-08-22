// src/components/SlideUpPanel.jsx
import { useState, useRef, useEffect } from "react";

export default function SlideUpPanel({ open, onClose, children }) {
  const panelRef = useRef();
  const [dragY, setDragY] = useState(0);
  const startY = useRef(0);

  useEffect(() => {
    const panel = panelRef.current;
    if (!open) {
      setDragY(panel?.offsetHeight || 0);
    } else {
      setDragY(0);
    }
  }, [open]);

  const onMouseDown = (e) => {
    startY.current = e.clientY;
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const onMouseMove = (e) => {
    const delta = e.clientY - startY.current;
    setDragY(Math.max(0, delta));
  };

  const onMouseUp = () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    // If dragged down more than 150px, close
    if (dragY > 150) onClose();
    else setDragY(0);
  };

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="absolute left-0 bottom-0 w-full max-h-[90vh] bg-white rounded-t-xl shadow-lg transform transition-transform"
        style={{
          transform: `translateY(${dragY}px)`,
        }}
      >
        <div
          className="w-12 h-1 bg-gray-300 rounded-full mx-auto my-3 cursor-grab"
          onMouseDown={onMouseDown}
        />
        <div className="p-6 overflow-y-auto" style={{ maxHeight: "80vh" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
// src/components/SlideUpPanel.jsx
import { useState, useRef, useEffect } from "react";

export default function SlideUpPanel({ open, onClose, children }) {
  const panelRef = useRef();
  const [dragY, setDragY] = useState(0);
  const startY = useRef(0);

  useEffect(() => {
    const panel = panelRef.current;
    if (!open) {
      setDragY(panel?.offsetHeight || 0);
    } else {
      setDragY(0);
    }
  }, [open]);

  const onMouseDown = (e) => {
    startY.current = e.clientY;
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const onMouseMove = (e) => {
    const delta = e.clientY - startY.current;
    setDragY(Math.max(0, delta));
  };

  const onMouseUp = () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    // If dragged down more than 150px, close
    if (dragY > 150) onClose();
    else setDragY(0);
  };

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="absolute left-0 bottom-0 w-full max-h-[90vh] bg-white rounded-t-xl shadow-lg transform transition-transform"
        style={{
          transform: `translateY(${dragY}px)`,
        }}
      >
        <div
          className="w-12 h-1 bg-gray-300 rounded-full mx-auto my-3 cursor-grab"
          onMouseDown={onMouseDown}
        />
        <div className="p-6 overflow-y-auto" style={{ maxHeight: "80vh" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
