import { Pokemon } from "../models/pokemon.m";

//Funcion para traer los pokemones
export async function getPokemons(): Promise<Pokemon[]> {
  //Llamado de API REST
  //API FETCH, proporciona una interfaz JavaScript para acceder y manipular partes del canal HTTP, tales como peticiones y respuestas
  const response = await fetch(
    "https://unpkg.com/pokemons@1.1.0/pokemons.json",
  );

  //Vamos a retornar los pokemenos que hayan en la API según el modelos que tenemos, ya que no nos interesan toda la información de cada pokemon

  //Lo que nos devuelve este API es un JSON, entonces lo guardamos aqui
  const datos = await response.json();

  //En esta nueva constante almacenamos los pokemons
  const pokemons = datos.results.map((pokemon: any) => ({
    //Necesitamos asignar los valores de json a nuestro map para poder utilizarlos en nuestra pagina
    //La primera variable viene del pokemon.m.ts y la otra viene directamente como aparece en la API
    name: pokemon.name,
    id: pokemon.national_number,
    imggif: pokemon.sprites["animated"],
    imglarge: pokemon.sprites["large"],
    imgnormal: pokemon.sprites["normal"],
    total: pokemon.total,
    hp: pokemon.hp,
    attack: pokemon.attack,
    defense: pokemon.defense,
    sp_atk: pokemon.sp_atk,
    sp_def: pokemon.sp_def,
    speed: pokemon.speed,
    type: pokemon.type[0]

  }));

  return pokemons;
}
