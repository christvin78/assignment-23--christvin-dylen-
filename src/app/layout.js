"use client";

import { ConfigProvider } from "antd";
import "antd/dist/reset.css";
import "./styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#1677ff",
              borderRadius: 8,
              fontSize: 16,
            },
          }}
        >
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
