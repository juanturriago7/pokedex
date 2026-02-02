import react,{useEffect, useState} from "react";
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
  const[pokemons,setPokemons] = useState<Pokemon[]>([]);

  useEffect(()=>{
    const ObtenerTodos = async() =>{
      const allPokemons = await getPokemons();
      setPokemons(allPokemons);
    }
    ObtenerTodos();
    
  });



  return (
    <>
      <h1>Pokemon</h1>

      <div className="content-wrapper">
        <div className="content">
          <div className="row gap-3">
            <Card className="mx-auto" style={{ width: "18rem" }}>
              <Card.Header>Tipo: Fantasma</Card.Header>
              <Card.Img width="100" height="100" variant="top" src="https://img.pokemondb.net/sprites/black-white/anim/normal/gengar.gif" className="d-block mx-auto w-50" />
              <Card.Body>
                <Card.Title className="text-center">Gengar</Card.Title>
                <ListGroup className="list-group-flush">
                  <ListGroup.Item>HP: ##</ListGroup.Item>
                  <ListGroup.Item>Ataque: ##</ListGroup.Item>
                  <ListGroup.Item>Defensa: ##</ListGroup.Item>
                  <ListGroup.Item>E. Ataque: ##</ListGroup.Item>
                  <ListGroup.Item>E. Defensa: ##</ListGroup.Item>
                  <ListGroup.Item>Velocidad: ##</ListGroup.Item>

                </ListGroup>
              </Card.Body>
            </Card>

          </div>
        </div>
      </div>
    </>
  );
};

export default Listado;
