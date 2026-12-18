import "../css/card.css"
import Link from "next/link";

type CardProps={
    id:string |number,
    name:string,
    picture:string,
}

export function Card({ id, name, picture }: CardProps){
    function formatId(id:number|string):string{
        return String(id).padStart(3,"0");
    }
    return(
        <>
        <Link href={`/pokemon/detail/${id}`}>
            <div className="card">
                <div className="title">
                    <div className="the_h1">
                        <h1># {formatId(id)}</h1>
                    </div>
                    <div className="the_p">
                        <p>{name}</p>
                    </div>
                </div>
                <div
                className="image">
                    <img src={picture} alt={name} />
                </div>
            </div>
        </Link>
        </>
    )
}