const btn = document.querySelector('#btn')
const colourBox = document.querySelector('#colourBox')
const colourText = document.querySelector('#colourText')
const sound = new Audio('mouse click.mp3')

btn.addEventListener('click', function() {
    const randomColour = getRandomColour()
    colourBox.style.backgroundColor = randomColour
    colourText.textContent = randomColour
    sound.currentTime = 0
    sound.play()
})

function getRandomColour() {
    const letters = '0123456789ABCDEF'
    let colour = '#'
    for (let i = 0; i < 6; i++) {
        colour += letters[Math.floor(Math.random() * 16)]
    }
    return colour
}