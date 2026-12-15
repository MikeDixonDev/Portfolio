// template_822tc3k
// service_f3z2ir9
// ts61UopYfmBgCRwg0
let isModalOpen = false
let contrastToggle = false
const scaleFactor = 1 / 20

function moveBackground(event) {
  const shapes = document.querySelectorAll('.shape')
  const x = event.clientX * scaleFactor
  const y = event.clientY * scaleFactor
  
  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0
    const boolInt = isOdd ? -1 : 1
    shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`
  }
}

function toggleContrast() {
  contrastToggle = !contrastToggle
  if (contrastToggle) {
    document.body.classList += " dark-theme"
  }
  else {
    document.body.classList.remove('dark-theme')
  }
}


function contact(event) {
  event.preventDefault()
  const loading = document.querySelector('.modal__overlay--loading') 
  const success = document.querySelector('.modal__overlay--success')
  loading.classList += ' modal__overlay--visible'
  emailjs
  .sendForm(
    'service_f3z2ir9',
    'template_822tc3k',
    event.target,
    'T8ECIVK9gqZE2VBMZ'
  ).then(() => {
  loading.classList.remove('modal__overlay--visible')
  success.classList += ' modal__overlay--visible'  
}).catch(() => {
  loading.classList.remove('modal__overlay--visible')
  alert(
    "this email service is temporarily unavailable. Contact me at mikewritez@outlook.com"
   )
 })
}


function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false
    return document.body.classList.remove("modal--open")
  }
  isModalOpen = true
  document.body.classList += " modal--open"
}

