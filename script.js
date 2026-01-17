let btns = document.querySelectorAll('div')
let display = document.querySelector('#dinp')
let buffer = 0

btns.forEach(btn => {
    btn.addEventListener('click', (event) => {
        let elem = event.currentTarget
        let elemText = elem.innerText

        if (elemText == 'C') {
            display.value = ''
        } else if (elem.id == 'equals') {
            try {
                let result = eval(display.value)
                display.value = result
            } catch {
                display.value = "None"
            }
        } else {
            display.value += elemText
        }
    })
})