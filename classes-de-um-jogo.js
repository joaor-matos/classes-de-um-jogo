class Heroi{
    constructor(nomeHeroi, idadeHeroi, tipoHeroi){
        this.nomeHeroi = nomeHeroi;
        this.idadeHeroi = idadeHeroi;
        this.tipoHeroi = tipoHeroi;
    }
    atacar(){
        switch(this.tipoHeroi){
            case "mago":
                console.log(`O tipo ${this.tipoHeroi} atacou usando magia`);
                break;
            case "guerreiro":
                console.log(`O tipo ${this.tipoHeroi} atacou usando espada`);
                break;
            case "monge":
                console.log(`O tipo ${this.tipoHeroi} atacou usando artes marciais`);
                break;
            case "ninja":
                console.log(`O tipo ${this.tipoHeroi} atacou usando shuriken`);
                break;
            default:
                console.log(`O tipo ${this.tipoHeroi} atacou usando seus punhos`);
                break;
        }
    };
}

let RavenQueen = new Heroi("Raven Queen", 15, "mago");
let Sora = new Heroi("Sora", 15, "guerreiro");
let JadenSmith = new Heroi("Jaden Smith", 13, "monge");
let Naruto = new Heroi("Naruto", 15, "ninja");

RavenQueen.atacar();
Sora.atacar();
JadenSmith.atacar();
Naruto.atacar();
