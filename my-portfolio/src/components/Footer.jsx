import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 mt-12">
      <div className="container mx-auto text-center text-slate-400">
        © {new Date().getFullYear()} Aarchi Prajapati — Built with ❤️
      </div>
    </footer>
  );
}
