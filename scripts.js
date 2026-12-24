const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

function convertValues(){
    const inputValorConverter = document.querySelector(".input-valor-a-converter").value
    const euaDolarHoje = 5.65
    const euroHoje = 6.05
    const libraHoje = 7.24
    const bitcoinHoje = 273119.75
    const ausDolarHoje = 3.68
    
    const valorMoedaToConvert = document.querySelector(".valor-moeda-to-convert")
    const valorMoedaConverted = document.querySelector(".valor-moeda-converted")
    
    if (currencySelect.value == "eua-dolar"){
        valorMoedaConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(inputValorConverter / euaDolarHoje)
    }

    if (currencySelect.value == "euro"){
        valorMoedaConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(inputValorConverter / euroHoje)
    }

    if (currencySelect.value == "libra"){
        valorMoedaConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP",
        }).format(inputValorConverter / libraHoje)
    }

    if (currencySelect.value == "bitcoin"){
        valorMoedaConverted.innerHTML = "₿ " + new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8,
        }).format(inputValorConverter / bitcoinHoje);
    }

    if (currencySelect.value == "aus-dolar"){
        valorMoedaConverted.innerHTML = new Intl.NumberFormat('en-AU', {
            style: 'currency',
            currency: 'AUD',
        }).format(inputValorConverter / ausDolarHoje);
    }

    valorMoedaToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(inputValorConverter)
}

function changeCurrency(){
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "eua-dolar"){
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value == "euro"){
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    if (currencySelect.value == "libra"){
        currencyName.innerHTML = "Libra"
        currencyImage.src = "./assets/libra.png"
    }

    if (currencySelect.value == "bitcoin"){
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin.png"
    }

    if (currencySelect.value == "aus-dolar"){
        currencyName.innerHTML = "Dólar australiano"
        currencyImage.src = "./assets/aus-dolar.png"
    }

    convertValues()
}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)