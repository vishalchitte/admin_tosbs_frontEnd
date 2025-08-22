// src/components/DraggableModal.jsx
import React, { useState, useRef } from "react";

export default function DraggableModal({ children, onClose }) {
  const modalRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });

  const onMouseDown = (e) => {
    if (e.target.closest(".drag-handle")) {
      setDragging(true);
      setOrigin({ x: e.clientX - pos.x, y: e.clientY - pos.y });
    }
  };
  const onMouseMove = (e) => {
    if (dragging) {
      setPos({ x: e.clientX - origin.x, y: e.clientY - origin.y });
    }
  };
  const onMouseUp = () => setDragging(false);

  return (
    <div
      className="fixed inset-0 z-50"
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      <div
        ref={modalRef}
        onMouseDown={onMouseDown}
        style={{
          transform: `translate(${pos.x}px, ${pos.y}px)`,
        }}
        className="absolute top-1/4 left-1/2 w-[90vw] max-w-3xl bg-white rounded-lg shadow-2xl overflow-auto"
      >
        {/* Header / drag handle */}
        <div className="drag-handle flex justify-between items-center bg-gray-100 p-4 cursor-move rounded-t-lg">
          <h3 className="text-lg font-semibold">Create Entity</h3>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
            ✕
          </button>
        </div>
        {/* Content area */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
