import React from 'react';
import './App.css';

// This is your single, reusable Card component!
const GameCard = (props) => {
  return (
    <div className="card">
      <img src={props.image} alt={props.title} className="card-image" />
      <div className="card-content">
        <h3>{props.title}</h3>
        <span className="release-date">📅 Release: {props.date}</span>
        <p>{props.description}</p>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>🎮 The Gamer's Radar</h1>
        <h2>A community hub tracking the most anticipated upcoming video game releases.</h2>
      </header>

      {/* Grid container holding your 10 required cards */}
      <div className="board-container">
        <GameCard 
          title="DOOM: The Dark Ages – Revelations" 
          date="July 7, 2026"
          description="Confront haunting truths to reclaim your freedom across new hellish levels featuring the new Chain Spear." 
          image="https://placehold.co/300x180/700000/ffffff?text=DOOM" 
        />
        <GameCard 
          title="Assassin's Creed Black Flag Resynced" 
          date="July 9, 2026"
          description="Set sail once again in a fully remastered and enhanced remake of the legendary pirate assassin adventure." 
          image="https://placehold.co/300x180/003366/ffffff?text=Black+Flag" 
        />
        <GameCard 
          title="Halo: Campaign Evolved" 
          date="July 28, 2026"
          description="Master Chief and Sgt. Johnson return in a massive ground-up remake featuring all-new clandestine operations." 
          image="https://placehold.co/300x180/225522/ffffff?text=Halo" 
        />
        <GameCard 
          title="Gears of War: E-Day" 
          date="October 6, 2026"
          description="Experience the brutal chaos of Emergence Day from the very beginning in this explosive prequel." 
          image="https://placehold.co/300x180/111111/ffffff?text=Gears+of+War" 
        />
        <GameCard 
          title="The Blood of Dawnwalker" 
          date="September 3, 2026"
          description="A dark, cinematic action-RPG following a lone warrior traversing a world plagued by ancient forces." 
          image="https://placehold.co/300x180/440044/ffffff?text=Dawnwalker" 
        />
        <GameCard 
          title="Control: Resonant" 
          date="September 24, 2026"
          description="Step back into the Oldest House for a trippy, telekinetic supernatural thriller sequel from Remedy." 
          image="https://placehold.co/300x180/555555/ffffff?text=Control" 
        />
        <GameCard 
          title="Call of Duty: Modern Warfare 4" 
          date="October 23, 2026"
          description="Features an all-new high-stakes DMZ extraction sandbox experience where every deploy is a massive risk." 
          image="https://placehold.co/300x180/884400/ffffff?text=CoD+MW4" 
        />
        <GameCard 
          title="Castlevania: Belmont's Curse" 
          date="October 15, 2026"
          description="A gorgeous new gothic adventure tasking the Belmont clan with purging Dracula's resurrected forces." 
          image="https://placehold.co/300x180/330000/ffffff?text=Castlevania" 
        />
        <GameCard 
          title="Fable" 
          date="February 23, 2027"
          description="Return to Albion in a gorgeous reimagining of the classic fairytale RPG, featuring the return of Jack of Blades." 
          image="https://placehold.co/300x180/004422/ffffff?text=Fable" 
        />
        <GameCard 
          title="Alien: Isolation 2" 
          date="TBA"
          description="The nightmare returns more than a decade later as players investigate the crash site of the infamous Project lab." 
          image="https://placehold.co/300x180/002200/ffffff?text=Alien" 
        />
      </div>
    </div>
  );
}

export default App;