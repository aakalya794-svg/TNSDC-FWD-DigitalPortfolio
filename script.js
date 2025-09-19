// Smooth scroll for nav links

document.querySelectorAll('.nav-links a').forEach(link => {

  link.addEventListener('click', e => {

    e.preventDefault();

    const targetID = link.getAttribute('href').slice(1);

    const targetSection = document.getElementById(targetID);

    if (targetSection) {

      targetSection.scrollIntoView({ behavior: 'smooth' });

    }

  });

});

// Contact form validation & submission simulation

const form = document.getElementById('contact-form');

const successMessage = document.getElementById('form-success');

form.addEventListener('submit', e => {

  e.preventDefault();

  

  clearErrors();

  let isValid = true;

  const name = form.name.value.trim();

  const email = form.email.value.trim();

  const message = form.message.value.trim();

  if (name.length < 3) {

    setError('name', 'Name must be at least 3 characters');

    isValid = false;

  }

  if (!validateEmail(email)) {

    setError('email', 'Please enter a valid email');

    isValid = false;

  }

  if (message.length < 10) {

    setError('message', 'Message should contain at least 10 characters');

    isValid = false;

  }

  if (isValid) {

    successMessage.textContent = `Thanks for reaching out, ${name}! I'll get back to you soon.`;

    form.reset();

  } else {

    successMessage.textContent = '';

  }

});

function setError(fieldId, message) {

  const formControl = document.getElementById(fieldId).parentElement;

  formControl.classList.add('error');

  const small = formControl.querySelector('small');

  small.textContent = message;

  small.style.display = 'block';

}

function clearErrors() {

  const formControls = form.querySelectorAll('.form-control');

  formControls.forEach(control => {

    control.classList.remove('error');

    const small = control.querySelector('small');

    small.textContent = '';

    small.style.display = 'none';

  });

}

function validateEmail(email) {

  const re = /\S+@\S+\.\S+/;

  return re.test(email);

}

// Colorful floating particles background animation

const particlesContainer = document.getElementById('color-particles');

const colors = ['#ff6f91', '#ff4f81', '#ff0077', '#ff3377', '#ff5f8f', '#ff4e85'];

const particles = [];

const particleCount = 60;

class Particle {

  constructor() {

    this.reset();

  }

  reset() {

    this.x = Math.random() * window.innerWidth;

    this.y = Math.random() * window.innerHeight;

    this.size = 4 + Math.random() * 4;

    this.color = colors[Math.floor(Math.random() * colors.length)];

    this.speedX = (Math.random() - 0.5) * 0.8;

    this.speedY = (Math.random() - 0.5) * 0.8;

    this.opacity = 0.6 + Math.random() * 0.4;

  }

  update() {

    this.x += this.speedX;

    this.y += this.speedY;

    if (this.x < 0 || this.x > window.innerWidth) this.speedX = -this.speedX;

    if (this.y < 0 || this.y > window.innerHeight) this.speedY = -this.speedY;

  }

  draw() {

    const particleElem = this.elem;

    particleElem.style.left = `${this.x}px`;

    particleElem.style.top = `${this.y}px`;

    particleElem.style.width = `${this.size}px`;

    particleElem.style.height = `${this.size}px`;

    particleElem.style.backgroundColor = this.color;

    particleElem.style.opacity = this.opacity;

  }

}

function createParticles() {

  for (let i = 0; i < particleCount; i++) {

    const p = new Particle();

    const div = document.createElement('div');

    div.classList.add('particle');

    particlesContainer.appendChild(div);

    p.elem = div;

    p.draw();

    particles.push(p);

  }

}

function animateParticles() {

  particles.forEach(p => {

    p.update();

    p.draw();

  });

  requestAnimationFrame(animateParticles);

}

window.onload = () => {

  createParticles();

  animateParticles();

};

window.onresize = () => {

  particles.forEach(p => p.reset());

};

