export type Pokemon = {
    //Empezamos a declarar los elementos según la información que vamos a capturar de json
    id: string;
    name: string;
    imggif: string;
    imglarge: string;
    imgnormal: string;
    total: string;
    hp: string;
    attack: string;
    defense: string;
    sp_atk: string;
    sp_def: string;
    speed: string;
    type: Array<any>;
}