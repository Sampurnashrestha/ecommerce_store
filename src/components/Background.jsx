import React from "react";

const Background = ({ children }) => {
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-100 -z-10" />

      {children}
    </div>
  );
};

export default Background;
