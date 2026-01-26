import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <p>Dashboard user navbar</p>
      {children}
      <p>Footer</p>
    </div>
  );
}
