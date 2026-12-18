'use client'

import { useState,type SyntheticEvent} from "react";
import { useRouter } from "next/navigation";

export function Search(){
    const [query,setQuery]=useState("");
    const routeur = useRouter();

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>){
        e.preventDefault();
        const slug=query.trim().toLowerCase();
        if(!slug) return;

        routeur.push(`/pokemon/${encodeURIComponent(slug)}`)
    }
    return(
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Exemple 1 "
      />
      <button type="submit" className="pok_btn"><img src="/pokeball.png" alt="" /></button>
    </form>
    );
}