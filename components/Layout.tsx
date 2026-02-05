import React from "react";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div style={{ minHeight: "100vh", padding: 16 }}>
      {children}
    </div>
  );
}
