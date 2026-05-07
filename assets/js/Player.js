import LocalStorageManager from "./LocalStorageManager.js";

export default class Player {
  static group = [];
  constructor(nome) {
    this.rank = null;
    this.nome = nome;
    this.points = 0;
    this.hp = 5;
  }
  
  resetHp(){
    this.hp = 5;
  }

  static localstoreToGroup() {    
    this.group = [];
    const getRank = LocalStorageManager.get("rank");

    getRank.forEach((item) => {
      const PlayerTemp = new Player(item.nome, item.points);
      this.group.push(PlayerTemp);
    })
    return this.group;
  }

}