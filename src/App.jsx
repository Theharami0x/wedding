import React, { useState } from "react";
import { Analytics } from "@vercel/analytics/next"
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import RosePetals from "./components/RosePetals";
import MusicToggle from "./components/MusicToggle";
import CardDeck from "./components/CardDeck";
import Venue from "./components/Venue";
import { festivities, story } from "./content";
import "./App.css";

export default function App() {
  const [opened, setOpened] = useState(false);
  return (
    <>
      <RosePetals />
      <main>
        <Hero onOpen={() => setOpened(true)} />
        {opened && (
          <>
            <MusicToggle />
            <Countdown />
            <CardDeck id="story" collection={story} />
            <CardDeck id="festivities" collection={festivities} />
            <Venue />
          </>
        )}
      </main>
      {opened && (
        <footer>
          <i>With love, always</i>
          <a href="#invitation">Back to invitation</a>
        </footer>
      )}
      <Analytics/>
    </>
  );
}
