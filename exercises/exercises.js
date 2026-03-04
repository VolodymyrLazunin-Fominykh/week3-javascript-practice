/*
    Exercise 1 :  Age display + Minor/Adult detextion: 
*/
const formatAge = (age) => {
    if ( age < 18 ) {
        return ` You are ${age} ( minor )`
    }
    else {
        return `You are ${age} ( Adult )`
    }
}

console.log(formatAge(17));
console.log(formatAge(20));

/*
    Exercise 2 : Display an array of skills ( lists use )
*/

const skills = ['HTML', 'CSS', 'Python', 'JS'];

skills.forEach((skill, index) => {
    console.log(`Skill num.${index}: ${skill}`)
});

// OR //

for (let i = 0; i < skills.length; i++) {
    console.log(`Skill num.${i + 1}: ${skills[i]}`)
};

/*
    Exercise 3 : Create an object of myself
*/ 
const developer = { // It's a dictionnary in python ( called object here )
    nickname: "Novea.",
    realName: "Volo",
    age: 17,
    skills: ['HTML', 'CSS', 'Python', 'JS'],
    isLearning: true,

    // Can add functions to this.
    introduce: function() {
        return `HI, I'm ${this.nickname}, I love code.`
    }
}
console.log(developer)

function getDayProgress(day) {
    if (day <= 7) {
        return "Week 1 - HTML & CSS";
    } else if (day <= 14) {
        return "Week 2 - Advanced CSS"
    } else if (day <= 21) {
        return "Week 3 - JS Fundamentals"
    } else {
        return "Advanced Territory !!"
    }
} 

for (let d = 0; d < 31; d += 7) {
    console.log(getDayProgress(d))
}