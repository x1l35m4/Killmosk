import textos from "./assets/js/textos.js"
import Player from "./assets/js/Player.js"
import RankManager from "./assets/js/RankManager.js"
import LocalStorageManager from "./assets/js/LocalStorageManager.js";

import { AudioSystem } from './assets/js/behaviors/ApiWebAudio.js';

import { soundEffects } from './assets/js/behaviors/Sounds.js';

window.onload = () => {
  
  //parou aqui
  AudioSystem.play(soundEffects[0]);
  
  const initialHeight = window.visualViewport.height;
  const initialWidth = window.visualViewport.width;
  
  const computedStyle = window.getComputedStyle(document.documentElement);
  document.documentElement.style.setProperty('--width-cap', '480px')
  
  const widthCap = computedStyle.getPropertyValue("--width-cap");
  const heightCap = computedStyle.getPropertyValue("--height-cap");
  
  
  // console.log(Number.parseInt(widthCap), " X ", Number.parseInt(heightCap));
  
  // console.log(initialHeight, " x ", initialWidth);
  
  // console.log({
  //   innerWidth: window.innerWidth,
  //   visualWidth: window.visualViewport.width,
  //   screenWidth: screen.width,
  //   devicePixelRatio: window.devicePixelRatio
  // });
  
  const container = document.querySelector('#container');
  const blackScreen = document.querySelector("#blackScreen");
  
  const intro = document.querySelector("#intro")
  const playerName = intro.querySelector('#playerName');
  const btnIniciar = intro.querySelector('#btnIniciar');
  const displayScore = intro.querySelector("#displayScore");
  
  const stage = container.querySelector('#stage');
  const btnPause = stage.querySelector('#btnPause');
  const main = stage.querySelector('#main');
  const gameTime = stage.querySelector("#gameTime");
  const playerScore = document.querySelector("#playerScore");
  const hpBarNivel = document.querySelector("#hpBarNivel");
  const hpText = document.querySelector("#hpText");
  const gameOver = document.querySelector("#gameOver");
  
  const elements = document.querySelectorAll("*");
  
  const rankHtmlElement = document.querySelector("#displayScore");
  
  window.addEventListener('error', (e) => {
    console.error('Erro global:', e.error);
  });
  
  // console.log(getComputedStyle(gameOver))
  
  /*
  gameOver.addEventListener('load',(evt)=>{
   // console.log(evt.target);
    console.log("Ola Mundo")
    //console.log(gameOver)
  }, true);
  */
  
  window.addEventListener('unhandledrejection', (e) => {
    console.error('Promise rejeitada:', e.reason);
  });
  
  window.addEventListener("resize", () => {
    //container.style.transform = `scale(${window.innerWidth / 900})`;
    //container.style.transformOrigin = "top left";
  });
  
  
  //showNames();
  
  
  /*
  setInterval(()=>{
    gameOver.classList.toggle("outside")
  },5000
  )*/
  /* 
   console.log(getComputedStyle(gameOver).zIndex);
   */
  
  let cicle = 0;
  let maxVel = 2;
  const player1 = new Player("player");
  const DT_DEFAULT = 1;
  let dt = DT_DEFAULT;
  let playing = false;
  let paused = true;
  const TIME_DEFAULT = [10, 10, 0];
  let time = [0, 0, 0];
  const insetos = [];
  const STAGES = { INTRO: "INTRO", GAME: "GAME" };
  let currentStage = STAGES.GAME;
  
  LocalStorageManager.startLocalstorageKeyRank();
  RankManager.gerarTabela();
  
  const colors = ["yellow", "blue", "green", "red"];
  
  for (let m = 0; m < 5; m++) {
    const cor = colors[Math.floor(Math.random() * 4)];
    addNew(`enemy-${cor}`);
  }
  
  btnPause.addEventListener('click', (evt) => {
    evt.preventDefault();
    gamePause();
  });
  
  document.addEventListener('keydown', (evt) => {
    if (evt.code == "KeyP") gamePause();
  })
  
  document.querySelectorAll('input[type="text"]').forEach((input) => {
    input.addEventListener("blur", (evt) => {
      formIsValid();
    })
  })
  
  btnIniciar.addEventListener('click', (evt) => {
    evt.preventDefault();
    start();
  });
  
  gameOver.querySelector("input[type=button]").addEventListener("click", (evt) => {
    //console.log(gameOver);
    evt.preventDefault()
    gameOver.classList.add("hide");
  })
  
  insetos.forEach(inseto => {
    randomPosition(inseto);
    inseto.addEventListener('mousedown', (evt) => {
      kill(evt.target)
    })
  })
  
  function loop() {
    calcDt();
    playerScore.innerHTML = `${textos.PONTOS}:${player1.points}`;
    gameTime.innerHTML = formatTime();
    
    if (paused == 0) {
      if (!blackScreen.classList.contains("hide")) blackScreen.classList.add("hide");
    } else {
      blackScreen.classList.remove("hide");
    }
    
    if (androidKeyboardIsActived()) {
      rankHtmlElement.classList.add("hide");
    } else {
      rankHtmlElement.classList.remove("hide");
    }
    
    
    insetos.forEach(inseto => {
      
      let px = getPositionX(inseto);
      let py = getPositionY(inseto);
      let dataTime = inseto.getAttribute("data-time");
      // if (dataTime <= 0) {
      //   dataTime = 50;
      //   inseto.style.transform = `rotate(${Math.random() * 180}deg)`;
      // } else {
      //   inseto.setAttribute("data-time", dataTime - 0.1);
      // }
      
      
      let rotate = getRotate(inseto);
      
      //setRotate(inseto, 0);
      //inseto.style.transform = `rotate(${rotate}deg)`;
      
      //Possivel bug, onde dt=0 esta resetando a posição x/y para Zero
      if (!paused) {
        let newPx = (px + maxVel * Math.cos(rotate * (Math.PI / 180))) * dt;
        let newPy = (py + maxVel * Math.sin(rotate * (Math.PI / 180))) * dt;
        
        
        
        
        if (newPx > 500) {
          newPx = -150;
          player1.hp--;
          randomY(inseto);
        }
        /*else if (newPx < 0) {
               newPx = 50
             }
        */
        /*
        if (newPy < 0) {
          newPy = 300
        } else if (newPy > 300) {
            newPy = 0;
        }*/
        
        setPositionX(inseto, newPx);
        setPositionY(inseto, newPy);
      }
      
    });
    
    let rankPy = getPositionY(rankHtmlElement);
    
    //console.log(cicle);
    
    cicle < .99 ? cicle += .01 : cicle = 0;
    
    if (cicle < 0.25 || cicle > 0.75) {
      setPositionY(rankHtmlElement, rankPy + 1);
    } else {
      setPositionY(rankHtmlElement, rankPy - 1);
    }
    
    hpBarNivel.style.width = 20 * player1.hp + "px";
    hpText.innerHTML = `HP:${(player1.hp)/*.toString.padStart('0', 2)*/}`
    if (player1.hp <= 0) {
      if (gameOver.classList.contains("hide")) {
        gameOver.classList.remove("hide");
      }
      player1.resetHp();
      reset();
    }
    
    engineTime();
    
    window.requestAnimationFrame(loop)
  }
  
  
  
  function gamePause() {
    //console.log(currentStage);
    if (currentStage != STAGES.GAME) return;
    
    if (paused) {
      paused = false;
      btnPause.classList.add("paused-disabled");
      btnPause.classList.remove("paused-enabled");
      
      
    } else {
      paused = true;
      btnPause.classList.remove("paused-disabled");
      btnPause.classList.add("paused-enabled");
      
    }
  }
  
  function calcDt() {
    dt = (playing * (1 - paused)) * DT_DEFAULT;
    if (dt < 0) dt = 0;
  }
  
  function addNew(className) {
    const element = window.document.createElement('div');
    element.classList.add("enemy");
    element.classList.add(className);
    element.setAttribute("data-time", 5);
    main.appendChild(element);
    insetos.push(element);
    return element;
  }
  
  function randomPosition(entity) {
    randomPositionX(entity);
    randomPositionY(entity)
  }
  
  function randomPositionX(entity) {
    const width = Number.parseInt(getComputedStyle(main).width);
    let newX = Math.random() * width;
    
    entity.style.left = `${newX}px`;
  }
  
  function randomPositionY(entity) {
    const height = Number.parseInt(getComputedStyle(main).height);
    let newY = Math.random() * height;
    console.log("height: ", height)
    
    entity.style.top = `${newY}px`
  }
  
  function getRotate(entity) {
    
    const style = window.getComputedStyle(entity);
    let transform = style.getPropertyValue("transform");
    
    if (transform === "none") return 0;
    
    const values = transform.split("(")[1].split(")")[0].split(",");
    const a = parseFloat(values[0]);
    const b = parseFloat(values[1]);
    
    return Math.round(Math.atan2(b, a) * (180 / Math.PI));
  }
  
  function setRotate(entity, deg) {
    entity.style.transform = `rotate(${deg}deg)`;
  }
  
  function getPositionX(entity) {
    let px = Number.parseFloat(entity.style.left) || Number.parseFloat(window.getComputedStyle(entity).left);
    
    return px;
  }
  
  function setPositionX(entity, x) {
    entity.style.left = x + 'px';
  }
  
  function getPositionY(entity) {
    let py = Number.parseFloat(entity.style.top) || Number.parseFloat(window.getComputedStyle(entity).top);
    
    return py;
  }
  
  function setPositionY(entity, y) {
    entity.style.top = y + 'px';
  }
  
  function kill(entity) {
    if (dt <= 0) return;
    const curX = entity.style.left;
    const curY = entity.style.top;
    
    adicionarKill();
    randomPositionY(entity);
    
    entity.style.left = "-64px";
    const dead = document.createElement("div");
    dead.setAttribute("class", "enemy enemy-dead");
    main.appendChild(dead);
    dead.style.top = curY;
    dead.style.left = curX;
    
    setTimeout(() => {
      dead.remove()
    }, 900)
  }
  
  function adicionarKill() {
    player1.points++;
  }
  
  function start() {
    console.log("fc-start");
    if (!nameIsValid()) return;
    reset();
    currentStage = STAGES.GAME;
    //console.log(currentStage);
    
    player1.nome = getInputNameValue();
    playing = true;
    paused = false;
    time = Array.from(TIME_DEFAULT);
    intro.classList.add("hide");
    stage.classList.remove('hide');
  }
  
  function reset() {
    console.log("fc-reset")
    finalizeRoundAndUpdateRanking()
    currentStage = STAGES.INTRO
    playing = false;
    paused = false;
    time = Array.from(TIME_DEFAULT);
    player1.resetHp()
    intro.classList.remove("hide");
    stage.classList.add('hide');
    
    insetos.forEach((inseto) => {
      const newX = Math.floor(Math.random() * -400) - 96;
      randomPosition(inseto);
      setPositionX(inseto, newX)
    })
  }
  
  function randomY(inseto) {
    const newY = Math.floor(Math.random() * 800);
    setPositionY(inseto, newY);
    
  }
  
  function finalizeRoundAndUpdateRanking() {
    const listPlayers = []
    LocalStorageManager.get("rank").forEach(player => {
      const newPlayer = new Player(player.nome);
      newPlayer.rank = player.rank;
      newPlayer.points = player.points;
      listPlayers.push(newPlayer)
    });
    
    if (player1.points > 0) {
      listPlayers.push(player1);
      listPlayers
        .sort((a, b) => b.points - a.points)
        .forEach((player, index) => {
          player.rank = index + 1;
        });
      listPlayers.pop();
      LocalStorageManager.set("rank", listPlayers);
    }
    
    player1.points = 0;
    RankManager.gerarTabela();
  }
  
  function formIsValid() {
    const isValid = nameIsValid();
    
    if (isValid) {
      btnIniciar.classList.remove("disabled")
    } else {
      if (!btnIniciar.classList.contains("disabled")) {
        btnIniciar.classList.add("disabled")
      }
    }
    
    return isValid;
  }
  
  function nameIsValid() {
    const inputName = playerName.querySelector('input[type="text"]');
    const msgShow = playerName.querySelector('span');
    const value = inputName.value.trim();
    
    // Vazio (primeira prioridade)
    if (!value) {
      msgShow.innerHTML = textos.MSG_NOME_OBG;
      changeInputStatus(inputName, false);
      return false;
    }
    
    // Tamanho máximo
    if (value.length > 8) {
      msgShow.innerHTML = textos.MSG_NOME_DEVE_TERNOMAXYCHARS;
      changeInputStatus(inputName, false);
      return false;
    }
    
    // Se passou por tudo, é válido
    msgShow.innerHTML = "";
    changeInputStatus(inputName, true);
    return true;
  }
  
  function engineTime() {
    
    time[2] < 0 ? (
        time[2] = 59,
        time[1] -= dt
      ) :
      (
        time[2] -= dt
      );
    
    if (time[1] < 0) {
      time[1] = 59;
      time[0] -= dt;
    }
    
    if (time[0] < 0) {
      reset();
    }
  }
  
  function formatTime() {
    const min = time[0].toString().padStart(2, "0");
    const seg = time[1].toString().padStart(2, "0");
    const currentTime = `${min}:${seg}`
    
    return currentTime;
  }
  
  function changeInputStatus(input, status) {
    
    status ? (
      input.classList.add("correct"),
      input.classList.remove("error")
    ) : (
      input.classList.remove("correct"),
      input.classList.add("error")
    )
  }
  
  function getInputNameValue() {
    return playerName.querySelector('input[type="text"]').value;
  }
  
  function androidKeyboardIsActived() {
    const vv = window.visualViewport;
    const height = vv.height;
    //return height < initialHeight;
    return false;
  }
  
  function showNames() {
    elements.forEach((ele) => {
      const span = document.createElement("div");
      span.innerHTML = ele.id;
      /*span.style.backgroundColor = "#000"*/
      span.style.color = "#f50";
      span.style.fontSize = "0.8rem";
      span.style.position = "absolute";
      span.style.left = "0px";
      span.style.top = "0px";
      
      if (ele.id != "container") {
        ele.appendChild(span)
      }
      
    })
  }
  
  reset();
  loop();
  
}