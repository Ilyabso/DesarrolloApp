import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header/Header";

export default function App(){
  return (
    <div className="app">
      <Header />
      <main style={{paddingTop:12}}>
        <Outlet />
      </main>
    </div>
  );
}
