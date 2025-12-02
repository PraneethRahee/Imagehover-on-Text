'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import CustomEase from 'gsap/CustomEase';

// Create placeholder images using base64 data URLs
const createPlaceholderImage = (text, color) => {
  const canvas = typeof window !== 'undefined' ? document.createElement('canvas') : null;
  if (!canvas) return '';
  
  canvas.width = 600;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  
  // Fill background
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  return canvas.toDataURL('image/jpeg', 0.8);
};

// Client data with colors
const clients = [
  { name: 'Native Instruments', color: '#4a5568' },
  { name: 'Oura', color: '#2d3748' },
  { name: 'HenderSchema', color: '#1a202c' },
  { name: 'B&O Play', color: '#2b6cb0' },
  { name: 'Nothing', color: '#1a365d' },
  { name: 'Gentle Monster', color: '#2d3748' },
  { name: 'Officing Paneria', color: '#4a5568' },
  { name: 'Polestar', color: '#2c5282' },
  { name: 'Fragment Design', color: '#1a365d' },
  { name: 'Superfracture', color: '#2d3748' },
  { name: 'Bang & Olufsen', color: '#1a365d' },
  { name: 'Sonos', color: '#2b6cb0' }
];

export default function Home() {
  useEffect(() => {

    gsap.registerPlugin(CustomEase);


    CustomEase.create("hop",
      "M0,0 C0.71,0.505 0.192,0.726 0.318,0.852 0.45, 0.984 0.504,1 1,1"
    );

    const clientPreview = document.querySelector(".clients-preview");
    const clientNames = document.querySelectorAll(".client-name");

    let activeClientIndex = -1;
    
    clientNames.forEach((client, index) => {
      let activeClientImgWrapper = null;
      let activeClientImg = null;

      client.addEventListener("mouseover", () => {
        if (activeClientIndex === index) return;

        if (activeClientIndex !== -1) {
          const previousClient = clientNames[activeClientIndex];
          const mouseoutEvent = new Event("mouseout");
          previousClient.dispatchEvent(mouseoutEvent);
        }
        activeClientIndex = index;

        const clientImgWrapper = document.createElement("div");
        clientImgWrapper.className = "client-img-wrapper";

        const clientImg = document.createElement("img");

        clientImg.src = createPlaceholderImage(clients[index].name, clients[index].color);
        
        gsap.set(clientImg, { scale: 1.25, opacity: 0 });

        clientImgWrapper.appendChild(clientImg);
        clientPreview.appendChild(clientImgWrapper);

        activeClientImgWrapper = clientImgWrapper;
        activeClientImg = clientImg;

        gsap.to(clientImgWrapper, {
          clipPath: "polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
          duration: 0.5,
          ease: "hop"
        });

        gsap.to(clientImg, {
          opacity: 1,
          duration: 0.25,
          ease: "power2.out"
        });

        gsap.to(clientImg, {
          scale: 1,
          duration: 1.5,
          ease: "hop"
        });
      });

      client.addEventListener("mouseout", (event) => {
        if (event.relatedTarget && client.contains(event.relatedTarget)) {
          return;
        }
        if (activeClientIndex === index) {
          activeClientIndex = -1;
        }
        if (activeClientImg && activeClientImgWrapper) {
          const clientImgToRemove = activeClientImg;
          const clientImgWrapperToRemove = activeClientImgWrapper;

          activeClientImg = null;
          activeClientImgWrapper = null;

          gsap.to(clientImgToRemove, {
            opacity: 0,
            duration: 0.5,
            ease: "power1.out",
            onComplete: () => {
              clientImgWrapperToRemove.remove();
            }
          });
        }
      });
    });
  }, []); // Empty dependency array ensures this runs only once

  return (
    <section className="clients">
      <div className="clients-preview"></div>
      <div className="clients-header">
        <p>Trusted Users</p>
      </div>
      <div className="clients-list">
        <div className="client-name">
          <h1>Native Instruments</h1>
        </div>
        <div className="client-name">
          <h1>Oura,</h1>
        </div>
        <div className="client-name">
          <h1>HenderSchema</h1>
        </div>
        <div className="client-name">
          <h1>B&O Play,</h1>
        </div>
        <div className="client-name">
          <h1>Nothing</h1>
        </div>
        <div className="client-name">
          <h1>Gentle Monster</h1>
        </div>
        <div className="client-name">
          <h1>Officing Paneria</h1>
        </div>
        <div className="client-name">
          <h1>Polestar</h1>
        </div>
        <div className="client-name">
          <h1>Fragment Design</h1>
        </div>
        <div className="client-name">
          <h1>Superfracture</h1>
        </div>
        <div className="client-name">
          <h1>Bang & Olufsen</h1>
        </div>
        <div className="client-name">
          <h1>Sonos</h1>
        </div>
      </div>
    </section>
  )
}
