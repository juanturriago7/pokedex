import react, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";

//Llamamos nuestro controlador, dónde mapeamos los datos
import { getPokemons } from "../controller/getpokemon";
//Ahora vamos a llamar al modelo
import { Pokemon } from "../models/pokemon.m";
import { get } from "http";

const Listado = () => {
  //Esto es para nosotros obtener el modelos de nuestros pokemons
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  //Acá obtenemos todos los pokemons
  useEffect(() => {
    const ObtenerTodos = async () => {
      const allPokemons = await getPokemons();
      setPokemons(allPokemons);
    };
    ObtenerTodos();
  });

  return (
    <>
      <h1>Pokemon</h1>

      <div className="content-wrapper">
        <div className="content">
          <div className="row gap-3">

            {/* con el slice, indicamos que queremos recorrer del 0 al 3 de todo el json */}
           
            {pokemons?.slice(0, 9).map((pokemon) => (
              <Card className="mx-auto" style={{ width: "18rem" }}>
                <Card.Header><b>Tipo:</b> { pokemon.type }</Card.Header>
                <Card.Img
                  width="100"
                  height="100"
                  variant="top"
                  src={pokemon.imggif}
                  className="d-block mx-auto w-50"
                />
                <Card.Body>
                  <Card.Title className="text-center">{pokemon.name}</Card.Title>
                  <ListGroup className="list-group-flush">
                    <ListGroup.Item><b>HP:</b> {pokemon.hp}</ListGroup.Item>
                    <ListGroup.Item><b>Ataque:</b> {pokemon.attack}</ListGroup.Item>
                    <ListGroup.Item><b>Defensa:</b> {pokemon.defense}</ListGroup.Item>
                    <ListGroup.Item><b>E. Ataque:</b> {pokemon.sp_atk}</ListGroup.Item>
                    <ListGroup.Item><b>E. Defensa:</b> {pokemon.sp_def}</ListGroup.Item>
                    <ListGroup.Item><b>Velocidad:</b> {pokemon.speed}</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Listado;
