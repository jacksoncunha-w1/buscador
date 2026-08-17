const inputJaboticaba = document.getElementById("jaboticaba")


async function buscar() {
    const response = await fetch(`https://viacep.com.br/ws/${inputJaboticaba.value}/json/`)

    let endereco = await response.json()

    console.log(inputJaboticaba.value)

}