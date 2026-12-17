import './css/page.css'
import { GetListPokemon } from "./_components/server_component/listPokemon";
import { Suspense } from "react";

function App(){

return(
  <div className='all'>
    <div className="content_all">
      <Suspense fallback={
        <div className="loading_img">
          <img
            src="/pokemon_loading.gif"
            alt="loading pokedex ..."
          />
        </div>   
        }>
          <h1> Pokedex (1-100)</h1>
        <GetListPokemon/>
      </Suspense>
    </div>
  </div>


)

}

export default App



