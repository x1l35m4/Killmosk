import LocalStoreManager from "./LocalStorageManager.js"

export default class RankManager {
  static rankHtmlElement = document.querySelector("#displayScore");
  static body = this.rankHtmlElement.querySelector("tbody")

  static gerarTabela() {
    const rankTemp = LocalStoreManager.get("rank");

    this.body.innerHTML = "";
    rankTemp.forEach(player => {
      this.body.innerHTML += `
          <tr>
            <td>${player.rank}</td>
            <td>${player.nome}</td>
            <td>${player.points}</td>
          </tr>
      `
    });
  }

}