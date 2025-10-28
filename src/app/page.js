'use client';
import { Button } from 'antd';
export default function Home() {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(to right, #eef4ff, #dde9ff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: 36, color: "#002766" }}>
        Welcome to Student Management App 🎓
      </h1>
      <Button type='primary' href='/students'>Go Students</Button>
    </div>
  );
}
