const DEFAULT_CONFIG = {
  pageTitle: "Pixel Heart Quest",
  welcomeHeading: "welcome!",
  introMessage: "Hi! I made you a tiny pixel quest.",
  objectiveText:
    "Collect 3 hearts hidden in treasure chests, then find me waiting somewhere on the map.",
  signoffText: "good luck!",
  startButtonText: "begin",
  mobileHeading: "hey, there!",
  mobileMessage: "This game works best on a laptop or desktop with arrow keys.",
  heartFoundText: "you found one heart!",
  collectButtonText: "collect",
  heartTotal: 3,
  almostHeading: "hey, there!",
  almostMessage:
    "You found me! Collect all 3 hearts from the treasure chests, then come back to finish the game.",
  closeButtonText: "x",
  endingHeading: "success!!",
  endingMessage: "Yay, you found me!",
  replayButtonText: "play again",
  dodgeButtonText: "actually, i don't love this...",
  enablePetCompanion: true,
  musicVolume: 0.72,
  chestVolume: 0.9,
  assets: {
    map: "img/map.png",
    background: "img/trees.png",
    heart: "img/heart.gif",
    confetti: "img/confetti.gif",
    partner: "img/char2.png",
    player: {
      up: "img/char-up.png",
      down: "img/char-down.png",
      left: "img/char-left.png",
      right: "img/char-right.png",
    },
    pet: {
      up: "img/pet-back.png",
      down: "img/pet-front.png",
      left: "img/pet-side.png",
      right: "img/pet-side.png",
    },
    chests: {
      leftClosed: "img/chest-l-closed.png",
      leftOpen: "img/chest-l-open.png",
      rightClosed: "img/chest-r-closed.png",
      rightOpen: "img/chest-r-open.png",
    },
    audio: {
      music: "audio/bg.mp3",
      chest: "audio/chest.wav",
    },
  },
};

function mergeConfig(defaults, custom) {
  const output = { ...defaults, ...custom };
  output.assets = { ...defaults.assets, ...(custom.assets || {}) };
  output.assets.player = {
    ...defaults.assets.player,
    ...(custom.assets?.player || {}),
  };
  output.assets.pet = {
    ...defaults.assets.pet,
    ...(custom.assets?.pet || {}),
  };
  output.assets.chests = {
    ...defaults.assets.chests,
    ...(custom.assets?.chests || {}),
  };
  output.assets.audio = {
    ...defaults.assets.audio,
    ...(custom.assets?.audio || {}),
  };
  return output;
}

function setText(id, text) {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
}

function setImage(id, src) {
  const element = document.getElementById(id);
  if (element) element.src = src;
}

function cssUrl(src) {
  return `url("${src}")`;
}

document.addEventListener("DOMContentLoaded", async function () {
  const config = mergeConfig(DEFAULT_CONFIG, window.GAME_CONFIG || {});
  const assets = config.assets;
  const heartTotal = Number(config.heartTotal) || 3;
  const mapSize = 3000;

  document.title = config.pageTitle;
  setText("mobile-heading", config.mobileHeading);
  setText("mobile-message", config.mobileMessage);
  setText("welcome-heading", config.welcomeHeading);
  setText("intro-message", config.introMessage);
  setText("objective-text", config.objectiveText);
  setText("signoff-text", config.signoffText);
  setText("start-button", config.startButtonText);
  setText("heart-found-text", config.heartFoundText);
  setText("collect-heart", config.collectButtonText);
  setText("almost-heading", config.almostHeading);
  setText("almost-message", config.almostMessage);
  setText("close-almost", config.closeButtonText);
  setText("ending-heading", config.endingHeading);
  setText("ending-message", config.endingMessage);
  setText("yes", config.replayButtonText);
  setText("no-button", config.dodgeButtonText);

  document.body.style.backgroundImage = cssUrl(assets.background);
  setImage("map-img", assets.map);
  setImage("character2", assets.partner);
  setImage("heart", assets.heart);
  setImage("counter-heart", assets.heart);
  setImage("confetti", assets.confetti);

  const start = document.getElementById("start-button");
  const welcomePage = document.getElementById("welcome-page");
  const character = document.getElementById("character");
  const petCompanion = document.getElementById("pet-companion");
  const mapContainer = document.getElementById("map-container");
  const clue = document.getElementById("clue");
  const collectClue = document.getElementById("collect-heart");
  const almostFinalPopup = document.getElementById("almost-final-popup");
  const closeAlmost = document.getElementById("close-almost");
  const finalPopup = document.getElementById("final-popup");
  const yes = document.getElementById("yes");
  const confetti = document.getElementById("confetti");
  const heartCounter = document.getElementById("heart-counter");
  const audio = document.getElementById("myAudio");
  const chestAudio = document.getElementById("chestAudio");

  character.style.backgroundImage = cssUrl(assets.player.up);
  petCompanion.style.backgroundImage = cssUrl(assets.pet.up);
  petCompanion.hidden = !config.enablePetCompanion;
  audio.src = assets.audio.music;
  audio.volume = Math.max(0, Math.min(1, Number(config.musicVolume)));
  chestAudio.src = assets.audio.chest;
  chestAudio.volume = Math.max(0, Math.min(1, Number(config.chestVolume)));

  let hearts = 0;
  let doneClues = [];
  let hasUserInteracted = false;
  let chestFoundRecently = false;
  let characterX = 50;
  let characterY = 98;
  let oldX;
  let oldY;
  let currentDirection = "up";

  function updateCounter() {
    heartCounter.textContent = `${hearts} / ${heartTotal}`;
  }

  document.addEventListener("click", function () {
    if (!hasUserInteracted) {
      hasUserInteracted = true;
      audio.loop = true;
      audio.play().catch(() => {});
    }
  });

  start.addEventListener("click", () => {
    welcomePage.classList.add("start-game");
  });

  yes.addEventListener("click", () => {
    confetti.classList.add("confetti-show");
  });

  collectClue.addEventListener("click", () => {
    clue.classList.remove("clue-show");
  });

  closeAlmost.addEventListener("click", () => {
    almostFinalPopup.classList.remove("clue-show");
  });

  function areCoordinatesClose(a, b, threshold = 150) {
    const isXClose = Math.abs(a.x - b.x) <= threshold;
    const isYClose = Math.abs(a.y - b.y) <= threshold;
    return isXClose && isYClose;
  }

  function updateChestImage(chest, isOpen) {
    if (chest.classList.contains("r")) {
      chest.src = isOpen ? assets.chests.rightOpen : assets.chests.rightClosed;
    } else {
      chest.src = isOpen ? assets.chests.leftOpen : assets.chests.leftClosed;
    }
  }

  function checkChest() {
    if (chestFoundRecently) return;

    const chests = document.getElementsByClassName("chest");
    const charTop = parseInt(
      window.getComputedStyle(character).top.replace(/\D/g, ""),
      10
    );
    const charLeft = parseInt(
      window.getComputedStyle(character).left.replace(/\D/g, ""),
      10
    );

    for (const chest of chests) {
      const top = parseInt(
        window.getComputedStyle(chest).top.replace(/\D/g, ""),
        10
      );
      const left = parseInt(
        window.getComputedStyle(chest).left.replace(/\D/g, ""),
        10
      );

      if (
        areCoordinatesClose({ x: left, y: top }, { x: charLeft, y: charTop })
      ) {
        updateChestImage(chest, true);

        if (!doneClues.includes(chest.id)) {
          clue.classList.add("clue-show");
          chestAudio.currentTime = 0;
          chestAudio.play().catch(() => {});
          hearts++;
          updateCounter();
          doneClues.push(chest.id);
          chestFoundRecently = true;
          window.setTimeout(() => {
            chestFoundRecently = false;
          }, 1000);
        }
      }
    }
  }

  function checkGoal() {
    const goal = document.getElementById("character2");
    const charTop = parseInt(
      window.getComputedStyle(character).top.replace(/\D/g, ""),
      10
    );
    const charLeft = parseInt(
      window.getComputedStyle(character).left.replace(/\D/g, ""),
      10
    );
    const top = parseInt(
      window.getComputedStyle(goal).top.replace(/\D/g, ""),
      10
    );
    const left = parseInt(
      window.getComputedStyle(goal).left.replace(/\D/g, ""),
      10
    );

    if (areCoordinatesClose({ x: left, y: top }, { x: charLeft, y: charTop })) {
      if (hearts < heartTotal) {
        almostFinalPopup.classList.add("clue-show");
      } else {
        finalPopup.classList.add("clue-show");
      }
    }
  }

  function resizeCollisionMap(originalMap, targetWidth, targetHeight) {
    const originalWidth = originalMap.length;
    const originalHeight = originalMap[0].length;
    const scaleX = targetWidth / originalWidth;
    const scaleY = targetHeight / originalHeight;
    const resizedMap = new Array(targetWidth);

    for (let x = 0; x < targetWidth; x++) {
      resizedMap[x] = new Array(targetHeight);
      for (let y = 0; y < targetHeight; y++) {
        const originalX = Math.floor(x / scaleX);
        const originalY = Math.floor(y / scaleY);
        resizedMap[x][y] = originalMap[originalX][originalY];
      }
    }

    return resizedMap;
  }

  let collisionMap;
  try {
    const response = await fetch("json/collision_map2.json");
    collisionMap = await response.json();
  } catch (error) {
    return;
  }

  collisionMap = resizeCollisionMap(collisionMap, mapSize, mapSize);

  function checkCollision(newX, newY) {
    const collisionMapX = Math.floor((newX / 100) * (mapSize - 1));
    const collisionMapY = Math.floor((newY / 100) * (mapSize - 1));

    if (
      collisionMapY < 0 ||
      collisionMapY >= collisionMap.length ||
      collisionMapX < 0 ||
      collisionMapX >= collisionMap[0].length
    ) {
      return true;
    }

    return collisionMap[collisionMapY][collisionMapX] === 0;
  }

  function updateCharacterPosition() {
    character.style.left = `${characterX}%`;
    character.style.top = `${characterY}%`;

    const translateX = -characterX + (window.innerWidth / 2 / mapSize) * 100;
    const translateY = -characterY + (window.innerHeight / 2 / mapSize) * 100;
    const maxX = 100 - 100 * (window.innerWidth / mapSize);
    const maxY = 100 - 100 * (window.innerHeight / mapSize);

    if (
      translateY > -maxY &&
      translateY < 0 &&
      translateX < 0 &&
      translateX > -maxX
    ) {
      mapContainer.style.transform = `translate(${translateX}%, ${translateY}%)`;
      oldX = translateX;
      oldY = translateY;
    } else if (translateY > -maxY && translateY < 0) {
      mapContainer.style.transform = `translate(${oldX}%, ${translateY}%)`;
      oldY = translateY;
    } else if (translateX < 0 && translateX > -maxX) {
      if (oldY == null) {
        oldY = -(100 - 100 * (window.innerHeight / mapSize));
      }
      mapContainer.style.transform = `translate(${translateX}%, ${oldY}%)`;
      oldX = translateX;
    }
  }

  function updatePetCompanion() {
    if (!config.enablePetCompanion) return;

    petCompanion.className = `facing-${currentDirection}`;
    petCompanion.style.backgroundImage = cssUrl(
      assets.pet[currentDirection] || assets.pet.up
    );

    const offsets = {
      up: { x: -62, y: 18 },
      down: { x: 62, y: 20 },
      left: { x: 62, y: 18 },
      right: { x: -62, y: 18 },
    };
    const offset = offsets[currentDirection] || offsets.up;
    const syncPosition = () => {
      const rect = character.getBoundingClientRect();
      petCompanion.style.left = `${rect.left + rect.width / 2 + offset.x}px`;
      petCompanion.style.top = `${rect.top + rect.height / 2 + offset.y}px`;
    };

    window.requestAnimationFrame(syncPosition);
    window.setTimeout(syncPosition, 140);
    window.setTimeout(syncPosition, 520);
  }

  function handleKeyPress(event) {
    if (!event.key.includes("Arrow")) return;

    const step = 0.5;
    let newCharacterX = characterX;
    let newCharacterY = characterY;
    currentDirection = event.key.replace("Arrow", "").toLowerCase();
    character.style.backgroundImage = cssUrl(
      assets.player[currentDirection] || assets.player.up
    );

    switch (currentDirection) {
      case "up":
        newCharacterY -= step;
        break;
      case "down":
        newCharacterY += step;
        break;
      case "left":
        newCharacterX -= step;
        break;
      case "right":
        newCharacterX += step;
        break;
    }

    if (!checkCollision(newCharacterX, newCharacterY)) {
      characterX = newCharacterX;
      characterY = newCharacterY;
    }

    updateCharacterPosition();
    updatePetCompanion();
  }

  updateCounter();
  updateChestImage(document.getElementById("chest1"), false);
  updateChestImage(document.getElementById("chest2"), false);
  updateChestImage(document.getElementById("chest3"), false);
  mapContainer.style.transform = `translate(-30%, ${
    -(100 - 100 * (window.innerHeight / mapSize))
  }%)`;
  document.addEventListener("keydown", handleKeyPress);
  window.setInterval(checkChest, 100);
  window.setInterval(checkGoal, 100);
  updateCharacterPosition();
  updatePetCompanion();
});

function moveButton() {
  const button = document.getElementById("no-button");
  const newX =
    Math.floor(Math.random() * (2 * (window.innerWidth / 2) + 1)) -
    window.innerWidth / 2;
  const newY = Math.random() * (window.innerHeight / 2);

  button.style.transform = `translate(${newX}px, ${-newY}px)`;
}
