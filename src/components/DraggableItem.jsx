import React, { forwardRef, useState, useRef, useEffect } from "react";

const DraggableItem = forwardRef(({ children, defaultPosition = { x: 0, y: 0 }, name }, ref) => {
  const [position, setPosition] = useState(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y
    };
    e.preventDefault();
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      
      // Get the parchment box boundaries
      const parchmentBox = document.querySelector('.parchment-box');
      if (parchmentBox && ref?.current) {
        const boxRect = parchmentBox.getBoundingClientRect();
        const itemRect = ref.current.getBoundingClientRect();
        
        // Calculate new position
        let newX = dragRef.current.initialX + dx;
        let newY = dragRef.current.initialY + dy;
        
        // Get item dimensions
        const itemWidth = itemRect.width;
        const itemHeight = itemRect.height;
        
        // Constrain to box boundaries (relative to the scene container)
        const minX = -30; // Left boundary relative to scene
        const maxX = boxRect.width - itemWidth - 60; // Right boundary
        const minY = -40; // Top boundary
        const maxY = 320 - itemHeight; // Bottom boundary (scene height is 320)
        
        newX = Math.max(minX, Math.min(maxX, newX));
        newY = Math.max(minY, Math.min(maxY, newY));
        
        setPosition({ x: newX, y: newY });
      } else {
        setPosition({
          x: dragRef.current.initialX + dx,
          y: dragRef.current.initialY + dy
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, ref]);

  return (
    <div
      className="draggable-item"
      ref={ref}
      data-name={name}
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        cursor: isDragging ? "grabbing" : "grab"
      }}
      onMouseDown={handleMouseDown}
    >
      {children}
    </div>
  );
});

export default DraggableItem;