"use client";
import { useState } from "react";

type PageType = "home" | "projects" | "services" | "team" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    projects:"https://images.unsplash.com/photo-1504307651254-35680f356dfd",
    services:"https://images.unsplash.com/photo-1509395176047-4a66953fd231",
    team:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-orange-100">
      <nav className="flex justify-between p-4 bg-orange-600 text-white">
        <h1>Construction</h1>
        <div className="flex gap-6">
          {(["home","projects","services","team","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-orange-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}