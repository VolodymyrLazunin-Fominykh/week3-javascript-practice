
// Exercise 1 : Change text using JS

function changeText() {
    text = document.querySelector('#demoText');
    text.textContent = 'The text changed buddy ;)';
    text.style.color = 'red';
    text.style.fontWeight = 'bold';
};

function resetText() {
    text = document.querySelector('#demoText');
    text.textContent = 'This text is reseted';
    text.style.color = '';
    text.style.fontWeight = '';
};

// Exercise 2 : Change Colors

function changeColor(color) {
    const box = document.querySelector("#colorBox");
    box.style.backgroundColor = color;

    // Change text color for contrast

    if (color === 'red' || color === "#8B1A1A") {
        box.style.color = 'white';
    } else if ( color === 'blue') {
        box.style.color = 'white';
    } else {
        box.style.color = '#0f0f0f';
    };

    box.textContent = `Bg now ${color}`;
};

// Exercise 3 : Show / Hide Something

function toggleBox() {
    const box = document.querySelector('#hiddenBox');

    if (box.style.display === 'none') {
        box.style.display = 'block';
    } else {
        box.style.display = 'none';
    };
};

// Exercise 4 : Add Smth to List

function addSkill() {
    const input = document.querySelector('#skillInput');
    const list = document.querySelector('#skillList');

    const skillName = input.value.trim();

    if ( skillName === "" ) {
        alert("Enter a skill please")
        return;
    }

    const newSkill = document.createElement('li');
    newSkill.textContent = skillName

    list.appendChild(newSkill)

    // Clear 
    input.value = '';
    input.focus();
}

// Add some key response ( Enter = Add Skill if focused)

document.addEventListener("DOMContentLoaded", () => {
    const input = document.querySelector("#skillInput")
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addSkill();
        }
    });
});

// Exercise 5 Counter 

let count = 0;

function increment() {
    count++;
    updateCounter()
}

function decrement() {
    count--;
    updateCounter();
}

function resetCounter() {
    count = 0;
    updateCounter()
}

function updateCounter() {
    const counterEl =  document.querySelector('#counter')

    counterEl.textContent = count;
}