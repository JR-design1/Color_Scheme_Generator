// Initialize DOM Elements
const colorSchemeForm = document.getElementById('color-scheme-form')
const colorSchemeSection = document.getElementById('color-scheme-section')
const colorSchemeLabelsSection = document.getElementById('color-scheme-labels-section')
const seedColor = document.getElementById('seed-color')
const seedColorBackground = document.getElementById('seed-color-background')
const selectColorSchemeBtn = document.getElementById('select-color-scheme-btn')
const colorSchemeOptionsContainer = document.getElementById('color-scheme-options-container')
const selectLabelArr = document.querySelectorAll('.select-label')

// Sets the initial color palette to monochrome with a seed color of black
const initialUrl = 'https://www.thecolorapi.com/scheme?hex=000000&mode=monochrome'
getAndRenderDataFromColorsApi(initialUrl)


// Enables the color picker to update as user enters a color and the user changes the color or cancels the color
// Note: Could have used the normal color picker, but decided not to in order to have consistant styling across devices
seedColor.addEventListener('change', updateInputBackgroundColor)
seedColor.addEventListener('input', updateInputBackgroundColor)

function updateInputBackgroundColor(){
    seedColorBackground.style.backgroundColor = seedColor.value
}


// Opens options menu when the select menu is clicked for the color scheme
selectColorSchemeBtn.addEventListener('click', ()=>{
    elementToggleClass(colorSchemeOptionsContainer, 'hidden')
    selectLabelArr[0].focus()
})

selectLabelArr.forEach((selectLabel)=>{
    selectLabel.addEventListener('click', e=>{
        selectColorSchemeBtn.innerHTML = e.target.innerText + "<i class=\"fa-solid fa-chevron-down down-arrow\"></i>"

        document.querySelectorAll('.select-label i').forEach((checkedItem)=>{
            checkedItem.remove()
        })

        const selectedItem = document.getElementById(e.target.id)
        selectedItem.innerHTML += "<i class=\"fa-solid fa-check checkmark\"></i>"

        elementToggleClass(colorSchemeOptionsContainer, 'hidden')
    })
})

function elementToggleClass(element, className){
    element.classList.toggle(className)
}

document.addEventListener('keydown', e=>{
    // Opens the color palette input when the enter key is click and focused
    // Also selects an option in the select menu when the enter key is clicked and the option is focused
    if(e.key === 'Enter' && document.activeElement){
        document.activeElement.click()
    }
    
    else if(e.key === 'Escape' && colorSchemeOptionsOpen()){
        elementToggleClass(colorSchemeOptionsContainer, 'hidden')
    }

    // Allows users to interact with the select menu with the down arrow key to improve accessibility
    else if(e.key === 'ArrowDown' && colorSchemeOptionsOpen()){
        for(let i=0; i<selectLabelArr.length; i++){
            if(isFocusedElement(selectLabelArr[i]) && i<selectLabelArr.length-1){
                selectLabelArr[i+1].focus()
                break
            }
        }
    }

    // Allows users to interact with the select menu with the up arrow key to improve accessibility
    else if(e.key === 'ArrowUp' && colorSchemeOptionsOpen()){
        for(let i=selectLabelArr.length-1; i>0; i--){
            if(isFocusedElement(selectLabelArr[i]) && i>0){
                selectLabelArr[i-1].focus()
                break
            }
        }
    }
})

document.addEventListener('click', e=>{
    if(!document.getElementById('color-scheme-select-container').contains(e.target) && colorSchemeOptionsOpen()){
        elementToggleClass(colorSchemeOptionsContainer, 'hidden')
    }
})

function isFocusedElement(element){
    return document.activeElement === element
}

function colorSchemeOptionsOpen(){
    return !colorSchemeOptionsContainer.classList.contains('hidden')
}

colorSchemeForm.addEventListener('submit', (e)=>{
    e.preventDefault()

    // Store the seed color and color scheme in an object
    const colorSchemeFormData = new FormData(colorSchemeForm)
    const colorSchemeFormDataObj = {
        seedColor: colorSchemeFormData.get('seed-color'),
        colorScheme: colorSchemeFormData.get('color-scheme')
    }

    const url = 'https://www.thecolorapi.com/scheme?hex='+
    colorSchemeFormDataObj.seedColor.slice(1, colorSchemeFormDataObj.seedColor.length) +
    '&mode=' + colorSchemeFormDataObj.colorScheme

    getAndRenderDataFromColorsApi(url)
})

function getAndRenderDataFromColorsApi(url){
    fetch(url)
        .then(response=>response.json())
        .then(data=>{
            if(data.colors){
                renderColorsAndLabels(data.colors)
            }
        })
}


function renderColorsAndLabels(colors){
    colorSchemeSection.innerHTML = ''
    let colorSchemeLabelsHtml = ''

    colors.forEach((color)=>{
        const colorDiv = document.createElement('div')
        colorDiv.style.backgroundColor = color.hex.value
        colorSchemeSection.appendChild(colorDiv)

        colorSchemeLabelsHtml += `
        <p class="color-label">${color.hex.value}</p>
        `
    })

    colorSchemeLabelsSection.innerHTML = colorSchemeLabelsHtml
}