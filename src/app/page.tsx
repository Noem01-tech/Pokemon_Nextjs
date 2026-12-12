"use client"

import Image from "next/image";
import styles from "./page.module.css";
import { Card } from "./_components/card";
import { useEffect } from "react";
import { useState } from "react";

function App(){

 const [pokemon, setPokemon] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{const fetchPokemon=async()=>{
    try{
      const res=await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
      const data=await res.json();
      const details = await Promise.all(
        data.results.map((p:any)=>fetch(p.url).then((response)=>{return response.json()}))
      );
      setPokemon(details);
    }
    catch(err){
      console.error("erreur lors du fetch",err);
    }finally {
        setLoading(false);}
  }
  fetchPokemon();
  },[]);

  if(loading)return <p>Loading ...</p>

  return(
    <div className="pokemon-grid">
        <div>
          <h1>POKEMON (1-100)</h1>
          <div className="content">
              {pokemon.map((pok:any)=>(
                <Card id={pok.id} name={pok.name} picture={pok.sprites.front_default}/>
              ))}
          </div>
        </div>
    </div>
  )
}

export default App



