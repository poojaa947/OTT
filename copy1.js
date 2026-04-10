const carousel = document.querySelector('.carousel');
let sliders = [];
let slideIndex = 0;

// Example movies array
const movies = [
    {
        name: 'Ninja Hattori',
        des: 'A mischievous young ninja named Hattori becomes a friend, guardian and mentor to Kenichi Mitsuba, a slacker in elementary school who often runs into trouble.',
        image: 'img/d16.jpg',
    },
    {
        name: 'Tom and Jerry',
        des: 'Tom is a gray cat who is scheming, while Jerry is a brown mouse who is clever and spunky. Tom and Jerry are caught in an endless game of cat and mouse, with Jerry using his cunning to outsmart Tom. The series is driven by action and visual humor, and the characters rarely speak.',
        image: 'img2/A6.jpg',
    },
    {
        name: 'Doremon',
        des: 'Doraemon (ドラえもん) is a Japanese manga series written and illustrated by Fujiko F. Fujio. First serialized in 1969, the mangas chapters were collected in 45 tankōbon volumes published by Shogakukan from 1974 to 1996. The story revolves around an earless robotic cat named Doraemon, who travels back from the 22nd century to help a boy named Nobita Nobi.',
        image: 'img/d12.jpg',
    }
];

const createSlide = () => {
    // Prevent slideIndex from exceeding the length of the movies array
    if (slideIndex >= movies.length) {
        slideIndex = 0;
    }

    // Creating DOM elements for the slide
    let slide = document.createElement('div');
    let imgElement = document.createElement('img');
    let content = document.createElement('div');
    let h1 = document.createElement('h1');
    let p = document.createElement('p');

    // Attaching content to the elements
    h1.textContent = movies[slideIndex].name; // Movie name in h1
    p.textContent = movies[slideIndex].des;   // Movie description in p
    imgElement.src = movies[slideIndex].image; // Setting image src

    content.appendChild(h1);
    content.appendChild(p);
    slide.appendChild(content);
    slide.appendChild(imgElement);
    carousel.appendChild(slide);

    // Setting class names for styling
    slide.className = 'slide';
    content.className = 'slide-content';
    h1.className = 'movie-title';
    p.className = 'movie-desc';

    sliders.push(slide);

    // Apply margin-left to all slides (this will move the slides over)
    if (sliders.length > 1) {
        for (let i = 0; i < sliders.length; i++) {
            sliders[i].style.marginLeft = `-${100 * i}%`; // Move each slide over
        }
    }

    // Move to the next slide
    slideIndex++;
};

// Initialize the first 3 slides
for (let i = 0; i < 3; i++) {
    createSlide();
}

// Create a new slide every 3 seconds
setInterval(() => {
    createSlide();
}, 3000);
