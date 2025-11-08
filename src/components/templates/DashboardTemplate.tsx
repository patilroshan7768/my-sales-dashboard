"use client";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function DashboardTemplate({ children }: Props) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header / Navbar */}
      <header className="bg-indigo-600 text-white py-4 shadow">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <h1 className="text-xl font-bold">My Sales Dashboard</h1>
          <nav className="space-x-4">
            <a href="/dashboard" className="hover:underline">
              Dashboard
            </a>
            <a href="/" className="hover:underline">
              Home
            </a>
          </nav>
        </div>
      </header>

      {/* Main content area */}
      <main className="flex-1 container mx-auto px-6 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-4 text-center text-sm">
        © {new Date().getFullYear()} Sales Analytics Dashboard — Built with Next.js & Recharts
      </footer>
    </div>
  );
}
