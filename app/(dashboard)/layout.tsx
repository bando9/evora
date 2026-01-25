import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <p>Dashboard user navbar</p>
      {children}
      <p>Footer</p>
    </div>
  );
};

export default layout;
