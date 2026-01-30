
let modal = document.querySelector("#modal");
let backdrop = document.querySelector(".modal__backdrop");
let closeBtn = document.querySelector(".modal__close");
let modalSaveBtn = document.querySelector(".modal__save");
let inputName = document.querySelector(".modal__input")
let userNameOut = document.querySelector("#userName");
let interactiveLink = document.querySelector("#header__interactive-Link")
let submenu = document.querySelector("#interactiveSubmenu");

let ageInputField = document.querySelector(".age__check-input");
let ageResult = document.querySelector(".age__check-answer");
let ageButton = document.querySelector(".age__check-btn")

let guessNumberInput = document.querySelector(".guess-number__input")
let guessNumberResult = document.querySelector(".guess-number__answer")
let guessNumberButton = document.querySelector(".guess-number__btn")

let rpsButtons = document.querySelectorAll(".rps__btn-user");
let rpsResultText = document.querySelector(".rps__result");
let rpsConfirmButton = document.querySelector(".rps__btn-check");
let computerScoreElement = document.querySelector(".computer__stats");
let userScoreElement = document.querySelector(".user__stats");
let drawScoreElement = document.querySelector(".draw");

let operatorButtons = document.querySelectorAll(".calc__operator");
let firstNumberInput = document.querySelector(".input-primary");
let secondNumberInput = document.querySelector(".input-secondary");
let calculatorResult = document.querySelector(".calc__result");
let calculateButton = document.querySelector(".calc__operator-calculate");

let timeOutput = document.querySelector(".time-calc__result");
let timeInput = document.querySelector(".time-calc__input");
let timeButton = document.querySelector(".time-calc__btn");

let footballGameField = document.querySelector(".football__field");
let footballBallElement = document.querySelector(".football__ball-img");

let numberInputs = document.querySelectorAll(".bgstnumber__input-item");
let maxNumberResult = document.querySelector(".bgstnumber__result-text");

let themeToggle = document.querySelector(".switch__mode")

let memberImage = document.querySelector(".team-mmbr__img-item");
let memberName = document.querySelector(".team-mmbr__name");
let memberInfo = document.querySelector(".team-mmbr__info");
let memberNavButtons = document.querySelectorAll(".team-mmbr__btn");
let sliderIndicators = document.querySelectorAll(".team-mmbr__indicator");

let scientistElements = document.querySelectorAll(".sci__info-text");
let scientistActionButtons = document.querySelectorAll(".sci__btn-item");

let gameCategoryLinks = document.querySelectorAll(".header__submenu-link")
let contentSections = document.querySelectorAll("section[data-category]");

let subscribeButton = document.querySelector(".footer__email-btn-submit");
let emailField = document.querySelector(".footer__email-input-field");
let thanksModal = document.querySelector(".footer-modal");
let closeThanksButton = document.querySelector(".footer-modal__close-btn");
let thanksBackdrop = document.querySelector(".footer-modal__backdrop");

let dinoButton = document.querySelector(".dino__btn");
let dinoGameBackground = document.querySelector(".dino__bg");
let cactusElement = document.querySelector(".dino__cactus");
let dinoCharacter = document.querySelector(".dino__img");
let dinoScore = document.querySelector(".dino__result");

let result = 0;
let cactusX = dinoGameBackground.offsetWidth;
let bgX = 0;
let speed = 5;
let isRunning = false;
let isJumping = false;
let jumpHeight = 200; 
let jumpSpeed = 5; 
let dinoBottom = 37;
let jumpUp = true;



function moveGame() {
    if (!isRunning) return;

    cactusX -= speed;
    cactusElement.style.transform = `translateX(${cactusX}px)`;

    bgX -= speed;
    dinoGameBackground.style.backgroundPosition = `${bgX}px -50px`;

    if (isJumping) {
        if (jumpUp){
            dinoBottom += jumpSpeed;
            if (dinoBottom >= jumpHeight) jumpUp = false;
        } 
        else {
            dinoBottom -= jumpSpeed;
            if (dinoBottom <= 37) {
                dinoBottom = 37;
                isJumping = false;
                jumpUp = true;
            }
        }

        dinoCharacter.style.bottom = dinoBottom + "px";
    }

    let dinoRect = dinoCharacter.getBoundingClientRect();
    let cactusRect = cactusElement.getBoundingClientRect();

    if (
        dinoRect.left < cactusRect.right &&
        dinoRect.right > cactusRect.left &&
        dinoRect.bottom > cactusRect.top
    ) {
        alert(`Ви програли! Ваш рахунок: ${result}`);
        dinoButton.textContent = "Почати";
        isRunning = false;
        cactusX = dinoGameBackground.offsetWidth;
        cactusElement.style.transform = `translateX(${cactusX}px)`;
        return;
    }

    if (cactusX < -50) {
        cactusX = dinoGameBackground.offsetWidth + Math.random() * 300;
        result += 100;
        dinoScore.textContent = `${result}`
    }

    requestAnimationFrame(moveGame); 
}

dinoButton.addEventListener("click", () => {
    isRunning = !isRunning;
    if (isRunning) {
        moveGame();
        result = 0;
        dinoButton.textContent = "Зупинити";
    } 
    else {
        dinoButton.textContent = "Почати";
    }
});

document.addEventListener("keydown", event => {
    if (event.code === "Space") {
        event.preventDefault(); 
        if (!isJumping && isRunning) 
        {
            isJumping = true;
        }
    }
});

subscribeButton.addEventListener("click", btn => {
    if(emailField.value !== "")
    {
        thanksModal.classList.remove("is-hidden")
    }
})

function closeFooterModal() {
    thanksModal.classList.add("is-hidden");
}

thanksBackdrop.addEventListener("click", closeFooterModal);

closeThanksButton.addEventListener("click", closeFooterModal);

document.addEventListener("keydown", event => {
    if(event.key === "Escape") {
      closeFooterModal();
    }
});

gameCategoryLinks.forEach(link => {
    link.addEventListener("click", event => {

        let category = link.dataset.type;

        contentSections.forEach(sec => {
            if(sec.dataset.category === category) {
                sec.style.display = "block"; 
            }
            else {
                sec.style.display = "none"; 
            }
        });
    });
})

let scientists = [ 
    { 
        name: "Albert", 
        surname: "Einstein", 
        born: 1879, 
        dead: 1955, 
        id: 1 
    }, 
    { 
        name: "Isaac", 
        surname: "Newton", 
        born: 1643, 
        dead: 1727, 
        id: 2 
    }, 
    { 
        name: "Galileo", 
        surname: "Galilei", 
        born: 1564, 
        dead: 1642, 
        id: 3 
    }, 
    { 
        name: "Marie", 
        surname: "Curie", 
        born: 1867, 
        dead: 1934, 
        id: 4 
    }, 
    { 
        name: "Johannes", 
        surname: "Kepler", 
        born: 1571, 
        dead: 1630, 
        id: 5 
    }, 
    { 
        name: "Nicolaus", 
        surname: "Copernicus", 
        born: 1473, 
        dead: 1543, 
        id: 6 
    }, 
    { 
        name: "Max", 
        surname: "Planck", 
        born: 1858, 
        dead: 1947, 
        id: 7 
    }, 
    { 
        name: "Katherine", 
        surname: "Blodgett", 
        born: 1898, 
        dead: 1979, 
        id: 8 
    }, 
    { 
        name: "Ada", 
        surname: "Lovelace", 
        born: 1815, 
        dead: 1852, 
        id: 9 
    }, 
    { 
        name: "Sarah E.", 
        surname: "Goode", 
        born: 1855, 
        dead: 1905, 
        id: 10 
    }, 
    { 
        name: "Lise", 
        surname: "Meitner", 
        born: 1878, 
        dead: 1968, 
        id: 11 
    }, 
    { 
        name: "Hanna", 
        surname: "Hammarström", 
        born: 1829, 
        dead: 1909, 
        id: 12 
    } 
];

scientists.forEach((s, i) => {
    scientistElements[i].textContent = `${s.name} ${s.surname} (${s.born}–${s.dead})`;
});

renderScientists(scientists);

scientistActionButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        clearScientistHighlight();
        let key = btn.dataset.info;
        if(key && action[key]) {
            renderScientists(action[key](scientists));
        }
    });
});

function renderScientists(filteredScientists) {
    scientistElements.forEach((s, i) => {
        if (filteredScientists[i]) {
            s.textContent = `${filteredScientists[i].name} ${filteredScientists[i].surname} (${filteredScientists[i].born}–${filteredScientists[i].dead})`;
            s.classList.remove("sci__hidden");
        } 
        else {
            s.classList.add("sci__hidden");
        }
    });
}

function highlightScientist(index) {
    scientistElements.forEach(element => element.classList.remove("sci__highlight"));
    if (scientistElements[index]) 
    {
        scientistElements[index].classList.add("sci__highlight");
    }
}

function clearScientistHighlight() {
    scientistElements.forEach(element =>
        element.classList.remove("sci__highlight")
    );
}

let action = {
    bornInNineteenCentury: arr => {
        clearScientistHighlight();
        arr.forEach((s, i) => {
            if (s.born >= 1801 && s.born <= 1900) {
                scientistElements[i].classList.add("sci__highlight");
            }
        });
        return arr; 
    },
    sortByAlpha: arr => [...arr].sort((a, b) => a.surname.localeCompare(b.surname)),
    sortLife: arr => [...arr].sort((a, b) => (b.dead - b.born) - (a.dead - a.born)),
    surnameC: arr => {
        clearScientistHighlight();
        arr.forEach((s, i) => {
            if (s.surname.startsWith("C")) {
                scientistElements[i].classList.add("sci__highlight");
            }
        });
        return arr; 
    },
    removeNameA: arr => arr.filter(s => !s.name.startsWith("A")),
    sameFirstLetter: arr => {
        clearScientistHighlight();
        arr.forEach((s, i) => {
            if (s.name[0] === s.surname[0]) {
                scientistElements[i].classList.add("sci__highlight");
            }
        });
        return arr;
    },
    einsteinYear: arr => { 
        let einstein = arr.find(s => s.name === "Albert" && s.surname === "Einstein"); 
        alert(`Albert Einstein народився у ${einstein.born} році`); 
        return arr; 
    },
    longestLife: arr => {
        let latestIndex = 0;
        for (let i = 1; i < arr.length; i++) {
            if (arr[i].born > arr[latestIndex].born) {
                latestIndex = i;
            }
        }
        highlightScientist(latestIndex);
        return arr;
    },
    minMaxLife: arr => {
        let longestIndex = 0;
        let shortestIndex = 0;
        for (let i = 1; i < arr.length; i++) {
            if (
                arr[i].dead - arr[i].born >
                arr[longestIndex].dead - arr[longestIndex].born
            ) {
                longestIndex = i;
            }
            if (
                arr[i].dead - arr[i].born <
                arr[shortestIndex].dead - arr[shortestIndex].born
            ) {
                shortestIndex = i;
            }
        }
        scientistElements.forEach(el =>
            el.classList.remove("sci__highlight")
        );
        scientistElements[longestIndex].classList.add("sci__highlight");
        scientistElements[shortestIndex].classList.add("sci__highlight");
        return arr;
    }
};

let team = 
[
    {
        img: "/img/artem.jpg",
        name: "Артем Овсяніков",
        info: "Creator"
    },
    {
        img: "/img/teacher.jpg",
        name: "Лупій Анастасія",
        info: "Teacher №1"
    },
    {
        img: "/img/bandit_1.jpg",
        name: "Фея(Перша кімнатна бандитка)",
        info: "Засновниця кримінального групування"
    },
    {
        img: "/img/bandit_2.jpg",
        name: "Тесса(Друга кімнатна бандитка)",
        info: "Учасниця кримінального групування"
    },
];

let currentIndex = 0;

updateMember();
memberNavButtons[0].style.opacity = 0;

function updateIndicators() {
    sliderIndicators.forEach((indicator, index) => {
        indicator.classList.toggle(
            "team-mmbr__indicator--active",
            index === currentIndex 
        );
    });
}

function updateMember() {
    memberImage.src = team[currentIndex].img;
    memberName.textContent = team[currentIndex].name;
    memberInfo.textContent = team[currentIndex].info;
    updateIndicators();
}

memberNavButtons[1].addEventListener("click", () => {
    if (currentIndex < team.length - 1) {
        currentIndex++;
        updateMember();
    }
    
    if (currentIndex >= team.length - 1) {
        memberNavButtons[1].style.opacity = 0;
    } 
    else {
        memberNavButtons[1].style.opacity = 1;
    }

    memberNavButtons[0].style.opacity = 1;
});

memberNavButtons[0].addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateMember();
    }

    if (currentIndex <= 0) {
        memberNavButtons[0].style.opacity = 0;
    } 
    else {
        memberNavButtons[0].style.opacity = 1;
    }
    
    memberNavButtons[1].style.opacity = 1;
});

themeToggle.addEventListener("click", event =>{
    if(themeToggle.src.includes("switch__day")){
        themeToggle.src = "/svg/switch__night.svg"
    }
    else {
        themeToggle.src = "/svg/switch__day.svg"
    }
})

numberInputs.forEach( input => {
    input.addEventListener("input", event => {
        let values = []
        numberInputs.forEach( inp => {
            if(inp.value !== 0) {
                values.push(Number(inp.value))
            }
        })

        if(values.length>0) {
            let max = Math.max(...values)
            maxNumberResult.textContent = `Найбільше число яке ви ввели - ${max}`
        }
        else {
            maxNumberResult.textContent = `Найбільше число яке ви ввели - none`
        }
    })
});

footballGameField.addEventListener("click", event => {
    let fieldRect = footballGameField.getBoundingClientRect();
    let ballRect = footballBallElement.getBoundingClientRect();  

    let x = event.clientX - fieldRect.left - ballRect.width / 2;
    let y = event.clientY - fieldRect.top - ballRect.height / 2;  

    x = Math.max(0, Math.min(x, fieldRect.width - ballRect.width)); 
    y = Math.max(0, Math.min(y, fieldRect.height - ballRect.height));

    footballBallElement.style.left = `${x}px`;
    footballBallElement.style.top = `${y}px`;
});

timeButton.addEventListener("click", () => {
    if(isNaN(timeInput.value)) {
        alert("Введіть число!")
        return;
    }

    let totalSeconds = Number(timeInput.value)

    if(totalSeconds < 0) {
        timeOutput.textContent = "Введіть дійсне число"
        return;
    }

    let days = Math.floor(totalSeconds/86400)
    let hours = Math.floor((totalSeconds % 86400)/3600)
    let minutes = Math.floor((totalSeconds % 3600)/60)
    let seconds = totalSeconds % 60

    hours = ("0" + hours).slice(-2);
    minutes = ("0" + minutes).slice(-2);
    seconds = ("0" + seconds).slice(-2);

    timeOutput.textContent = `${days} дн. ${hours}:${minutes}:${seconds} `
});

let operators;
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        operators = button.dataset.action;
    });
});

calculateButton.addEventListener("click", () => {
    let result;

    if (operators === "plus") {
        result = Number(firstNumberInput.value) + Number(secondNumberInput.value)
    }
    else if(operators === "multiplication") {
        result = Number(firstNumberInput.value) * Number(secondNumberInput.value)
    }
    else if(operators === "minus") {
        result = Number(firstNumberInput.value) - Number(secondNumberInput.value)
    }
    else if(operators === "division") {
        if(Number(secondNumberInput.value) === 0){
            alert("На нуль ділити не можна!")
            return;
        }
        result = Number(firstNumberInput.value) / Number(secondNumberInput.value)
    }

    calculatorResult.textContent = `${result}`
});

let choices = ["Камінь", "Ножиці", "Папір"];
let computerScore = 0;
let userScore = 0;
let draw = 0;
let playerChoice = ""; 

rpsButtons.forEach(button => {
    button.addEventListener("click", () => {
        playerChoice = button.dataset.choice;
    });
});

rpsConfirmButton.addEventListener("click", () => {
    if(playerChoice === "") {
        return;
    }
    
    let computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let winner = "";
    rpsConfirmButton.textContent = `${computerChoice}`

    if(playerChoice === computerChoice) {
        winner = "Нічия";
        draw++
        rpsResultText.style.color = "black"
    } 
    else if (
        (playerChoice === "Камінь" && computerChoice === "Ножиці") ||
        (playerChoice === "Ножиці" && computerChoice === "Папір") ||
        (playerChoice === "Папір" && computerChoice === "Камінь")
    ) {
        winner = "Ви виграли раунд!";
        userScore++;
        rpsResultText.style.color = "#039900"
    } 
    else {
        winner = "Комп’ютер виграв раунд!";
        rpsResultText.style.color = "#990000"
        computerScore++;
    }

    rpsResultText.textContent = winner;
    computerScoreElement.textContent = `Комп'ютер - ${computerScore}`;
    userScoreElement.textContent = `Ви - ${userScore}`;
    drawScoreElement.textContent = `Нічия - ${draw}`
});

guessNumberButton.addEventListener("click", event => {
    let computerNumber = Math.floor(Math.random() * 10) + 1;

    if(isNaN(guessNumberInput.value)){
        alert("Введіть число!")
        return;
    }

    if(computerNumber === Number(guessNumberInput.value)){
        guessNumberResult.textContent = `Вітаю, ви вгадали число! ${computerNumber}`
        guessNumberResult.style.color = "#039900"
    }
    else{
        guessNumberResult.textContent = `Ви програли, комп’ютер загадав ${computerNumber}`
        guessNumberResult.style.color = "#990000"
    }
})

ageButton.addEventListener("click", event => {
    if(isNaN(ageInputField.value)){
        alert("Введіть число!")
        return;
    }

    if(Number(ageInputField.value) % 4 === 0){
        ageResult.textContent = "Ви народилися у високосний рік!"
        ageResult.style.color = "#039900"
    }
    else{
        ageResult.textContent = "Ви народилися не у високосний рік!"
        ageResult.style.color = "#990000"
    }
})

function closeModal() {
    modal.classList.remove("is-open");
}
 
backdrop.addEventListener("click", closeModal);

closeBtn.addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
    if(event.key === "Escape") 
    {
      closeModal();
    }
});

modalSaveBtn.addEventListener("click", event => {
    let name = inputName.value
    if(name === "") return; 
    if(name.length > 16){
        alert("Максимальна кількість символів 16!")
        return
    }
    
    userNameOut.textContent = `Вітаємо, ${name}!`;
    closeModal();
});

interactiveSubmenu.style.display = "none";

interactiveLink.addEventListener("click", event => {
    event.preventDefault(); 

    if(interactiveSubmenu.style.display === "none") {
        interactiveSubmenu.style.display = "flex"; 
    } 
    else {
        interactiveSubmenu.style.display = "none"; 
    }
});

document.addEventListener("click", event => {
    if(!interactiveLink.contains(event.target) && !interactiveSubmenu.contains(event.target)) {
        interactiveSubmenu.style.display = "none";
    }
});
