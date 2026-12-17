import { Card } from "../card";


export async function GetListPokemon(){
    const recup=await fetch('https://pokeapi.co/api/v2/pokemon/?limit=100');
    if(!recup.ok){
        throw new Error(`Fetch error :${recup.status}`)
    }
    const data=await recup.json();
    const details=await Promise.all(
        data.results.map((p:any)=>{
            return fetch(p.url).then((response)=>{
                if(!response.ok){
                    throw new Error(`Erreur HTTP: ${response.status}`)
                }
                return response.json();
            })})
    )
    const pokemon = details;

    return(
        <div className="grid">
            <div className="content">
                {pokemon.map((p:any)=>(
                    <Card key={p.id} id={p.id} name={p.name} picture={p.sprites.front_default}/>
                ))}
            </div>
        </div>
    )
}