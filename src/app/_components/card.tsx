

type CardProps={
    id:string |number,
    name:string,
    picture:string,
}

export function Card({ id, name, picture }: CardProps){
    return(
        <>
            <div className="card">
                <div className="title">
                    <h1>{id}</h1>
                    <p>{name}</p>
                </div>
                <img src={picture} alt={name} />
            </div>
        </>
    )
}