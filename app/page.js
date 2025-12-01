'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import CustomEase from 'gsap/CustomEase';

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

        // clientImg.src = createPlaceholderImage(clients[index].name, clients[index].color);
        clientImg.src=`img${index+1}.svg`
        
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
