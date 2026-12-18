import "../../../css/detail.css"
import { notFound } from "next/navigation";

type PokemonMoveSlot = {
  move: { name: string; url: string };
};

type PokemonTypeSlot = {
  slot: number;
  type: { name: string; url: string };
};

const formatName = (name: string) => name.replaceAll("-", " ");

export default async function DetailedPokemon({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    notFound();
  }

  const pokemon = await res.json();

  const typesText = [...(pokemon.types as PokemonTypeSlot[])]
    .sort((a, b) => a.slot - b.slot)
    .map((item) => formatName(item.type.name))
    .join(", ");

  const movesText = (pokemon.moves as PokemonMoveSlot[])
    .slice(0, 10)
    .map((item) => formatName(item.move.name))
    .join(", ");

  return (
    <div className="container">
      <div className="about">
        <p className="id"> N°:  {String(pokemon.id).padStart(3,"0")}</p>
        <p className="name"> {formatName(pokemon.name).toUpperCase()}</p>
        <p className="types">
          <strong >Types :</strong> {typesText || "Aucun"}
        </p>
        <p className="moves">
          <strong>Attacks :</strong> {movesText || "Aucune"}
        </p>
      </div>
      <div className="picture">
        <img src={pokemon.sprites.front_default} alt="" />
      </div>
    </div>
  );
}