console.log(document);

let sectionRef = document.querySelector('#pageSection');
console.log(sectionRef);

let textRefs = document.querySelectorAll('.text-field');
console.log(textRefs);

// for(let textRef of textRefs) {
//     textRef.textContent = 'Heja Arsenal!';
// }

textRefs.forEach((textRef, index) => {
    textRef.textContent = `Heja Arsenal x${index + 1}!`;

    if(index % 2 === 0) {
        // Funkar men ajja bajja
        // textRef.setAttribute('style', 'color: red;');
        // textRef.style = 'color: red;';

        // Detta är okej!
        // textRef.style.color = 'red';

        // Gör helst såhär
        textRef.classList.add('t-red');
    } else {
        // textRef.style.backgroundColor = 'red';
        textRef.classList.add('b-red');
    }

    if(index === textRefs.length - 1) {
        // textRef.setAttribute('id', 'hejaArsenal');
        textRef.id = 'hejaArsenal';
    }
});

const textRef = document.createElement('p');
textRef.textContent = 'Heja Arsenal x6!';
sectionRef.appendChild(textRef);

const pRef = document.createElement('p');
const textNodeRef = document.createTextNode('Heja Arsenal x4.5!');
pRef.appendChild(textNodeRef);
console.log(pRef);

const beforeRef = document.querySelector('#hejaArsenal');
sectionRef.insertBefore(pRef, beforeRef);

textRef.addEventListener('click', printTextToConsole);

function printTextToConsole(event) {
    console.log(event.target.textContent);
}

textRefs.forEach(textRef => {
    textRef.addEventListener('mouseover', (event) => {
        console.log(event.target.textContent);
        event.target.classList.toggle('t-red');
    });
})
