import Player from "./Player.js"

export default class LocalStorageManager {

  static set(key, dados) {
    const json = JSON.stringify(dados);
    return localStorage.setItem(key, json)
  }

  static get(key) {
    return JSON.parse(localStorage.getItem(key))
  }

  static isPresent(key) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return false;

      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined;
    } catch {
      localStorage.removeItem(key);
      return false;
    }
  }

  static startLocalstorageKeyRank() {
    if (LocalStorageManager.isPresent("rank")) return;
    const rank = [
      {rank:1,
        nome:"Joe",
        points:5
      },
      {rank:2,
        nome:"Silvia",
        points:2
      },
      {rank:3,
        nome:"Paulo",
        points:1
      },
    ]


    LocalStorageManager.set("rank", rank);
  }

}