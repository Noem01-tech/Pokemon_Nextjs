import { Card } from "../../_components/card";
import { notFound } from "next/navigation";
import '../../css/pokemon.css'
import Link from "next/link";
import { Suspense } from "react";

export default async function GetPokemon({params}:{params:Promise<{slug:string}>}){
    const {slug}= await params;
    const cleanSlug=decodeURIComponent(slug).trim().toLowerCase();
    const recup=await fetch(`https://pokeapi.co/api/v2/pokemon/${cleanSlug}`);
    if(!recup.ok){
        notFound();
    }
    const data=await recup.json();

    return(
        <div className="grid">
            <div className="content_pok">
                <Card id={data.id} name={data.name} picture={data.sprites.front_default}/>
            </div>
        </div>
    )
}