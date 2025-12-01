'use client';

import { useEffect } from 'react';

export default function Test() {
  useEffect(() => {
    const clientPreview = document.querySelector(".clients-preview");
    
    if (clientPreview) {
      console.log("Found client preview element");
      
      // Create a simple test image
      const testImg = document.createElement("img");
      testImg.src = "/img1.svg";
      testImg.style.width = "100px";
      testImg.style.height = "100px";
      testImg.style.position = "absolute";
      testImg.style.top = "0";
      testImg.style.left = "0";
      
      clientPreview.appendChild(testImg);
      console.log("Test image added");
    } else {
      console.log("Client preview element not found");
    }
  }, []);

  return (
    <section className="clients">
      <div className="clients-preview"></div>
      <div className="clients-header">
        <p>Trusted Users</p>
      </div>
      <div className="clients-list">
        <div className="client-name">
          <h1>Test Client</h1>
        </div>
      </div>
    </section>
  )
}