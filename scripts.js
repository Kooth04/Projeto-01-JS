const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

function convertValues(){
    const inputValorConverter = document.querySelector(".input-valor-a-converter").value
    const dolarHoje = 5.2
    const euroHoje = 6.2
    
    const valorMoedaToConvert = document.querySelector(".valor-moeda-to-convert")
    const valorMoedaConverted = document.querySelector(".valor-moeda-converted")
    
    if (currencySelect.value == "dolar"){
        valorMoedaConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(inputValorConverter / dolarHoje)
    }

    if (currencySelect.value == "euro"){
        valorMoedaConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(inputValorConverter / euroHoje)
    }

    valorMoedaToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputValorConverter)
}

function changeCurrency(){
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "dolar"){
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value == "euro"){
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    convertValues()
}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)