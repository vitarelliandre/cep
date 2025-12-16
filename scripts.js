document.getElementById('cep').addEventListener('blur', (evento)=> {
    const elemento = evento.target
    const cepInformado = elemento.value

    if(!(cepInformado.length === 8)){
        alert('CEP inválido')
        return
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro
                localStorage.setItem('logradouro', data.logradouro)

                document.getElementById('bairro').value = data.bairro
                localStorage.setItem('bairro', data.bairro)

                document.getElementById('cidade').value = data.localidade
                localStorage.setItem('cidade', data.localidade)

                document.getElementById('estado').value = data.uf
                localStorage.setItem('estado', data.uf)
            }else{
                alert('CEP não encontrado')
            }
        })
        .catch(error => console.error('Erro ao buscar CEP:', error))
    
}) 

const form = document.querySelector('form')
const campos = [
    'cep',
    'logradouro',
    'bairro',
    'cidade',
    'estado',
    'numero'
]
campos.forEach(id => {
    const input = document.getElementById(id)
    input.addEventListener('input', () => {
        localStorage.setItem(id, input.value)
    })
})

window.addEventListener('DOMContentLoaded', () => {
    campos.forEach(id => {
        const valorSalvo = localStorage.getItem(id)
        if (valorSalvo) {
            document.getElementById(id).value = valorSalvo
        }
    })
})