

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
            <div className="card">
                <div className="title">
                    <h1># {formatId(id)}</h1>
                    <p>{name}</p>
                </div>
                <img src={picture} alt={name} />
            </div>
        </>
    )
}