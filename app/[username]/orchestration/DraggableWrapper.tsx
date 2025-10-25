import React, { forwardRef } from "react";

const DraggableWrapper = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  ({ children, ...props }, ref) => {
    return (
      <div ref={ref} {...props}>
        {children}
      </div>
    );
  }
);

DraggableWrapper.displayName = "DraggableWrapper";

export default DraggableWrapper;
