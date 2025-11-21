import React, { forwardRef } from "react";

const Hotspot = forwardRef(({ children, style = {}, visible = false }, ref) => {
  return (
    <div
      ref={ref}
      className={`hotspot ${visible ? "visible-hotspot" : ""}`}
      style={{
        position: "absolute",
        pointerEvents: "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
});

export default Hotspot;