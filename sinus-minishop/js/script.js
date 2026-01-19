// Code here!
/* 1 */
document.querySelector('.art-1 > h3').textContent = 'Potato';

/* 2 */
document.querySelector('header>nav>a:first-child').textContent = 'Start';

/* 3 */
document.querySelector('header>nav>a:nth-child(3)').textContent = 'Mail Us';

/* 4 */
document.querySelector('.art-2>p').textContent = 'Denna borde du ha!';

/* 5 */
let btnRef = document.querySelector('.art-1>button');
btnRef.style.backgroundColor = '#ff0000'
btnRef.textContent = 'Köp!';

/* 6 */
document.querySelector('.art-3').style.backgroundColor = '#00fff0';

/* 7 */
const addressRef = document.querySelector('footer>section>article:nth-child(2)>p');
addressRef.innerHTML = 'Jesper Nyberg <br />Anjalagatan 5 <br />664 34, Grums';

console.log(addressRef.textContent);
console.log(addressRef.innerText);

/* 8 */
document.querySelectorAll('p').forEach(p => {
    p.style.color = 'red';
});

/* 9 */
document.querySelectorAll('article>button').forEach(btn => {
    btn.textContent = 'Add to cart!';
});

/* 10 */
document.querySelector('header>nav>a').classList.add('active');

/* 11 */
// document.querySelector('.logo').classList.remove('logo');

/* 12 */
const navRef = document.querySelector('header>nav');
console.log(navRef);

const newlinkRef = document.createElement('a');
newlinkRef.textContent = 'Contact';
newlinkRef.href = '#';

const cartRef = document.querySelector('header>nav>img');
console.log(cartRef);

navRef.insertBefore(newlinkRef, cartRef);

/* 13 */
const articleRef = document.createElement('article');
articleRef.classList.add('art-4');
document.querySelector('main').appendChild(articleRef);

const figureRef = document.createElement('figure');
articleRef.appendChild(figureRef);

const imgRef = document.createElement('img');
imgRef.src = 'img/hoodie-forrest.png';
imgRef.alt = 'Hoodie';
figureRef.appendChild(imgRef);

let headingRef = document.createElement('h2');
headingRef.textContent = 'Sinus Hoodie';
articleRef.appendChild(headingRef);

headingRef = document.createElement('h3');
headingRef.textContent = 'Forrest';
articleRef.appendChild(headingRef);

const pRef = document.createElement('p');
pRef.textContent = 'Denna borde du bara ha!';
articleRef.appendChild(pRef);

const newBtnRef = document.createElement('button');
newBtnRef.textContent = 'Add to cart!';
articleRef.appendChild(newBtnRef);

/*
<article class="art-1">
<figure>
<img src="img/hoodie-ash.png" alt="hoodie" />
</figure>
<h2>Sinus Hoodie</h2>
<h3>Ash</h3>
<p>
Lorem ipsum dolor sit amet consectetur adipisicing elit.
Minus doloremque ducimus enim!
</p>
<button>buy</button>
</article>
*/

   /* 14 */
document.querySelector('.logo').addEventListener('click', () => {
    console.log('Found you!');
});


/* 15 */
const artRefs = document.querySelectorAll('main>article');
artRefs.forEach(art => {
    art.addEventListener('click', (event) => {
        let nameRef = event.currentTarget.querySelector('h3').textContent;
        console.log(`Hi I'm ${nameRef}!`);
        
    });
})





