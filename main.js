// 🏆 Snack 1
// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}
// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.



const getPostTitle = id => {
    const promessa = new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(response => response.json())
            .then(obj => resolve(obj.title))
            .catch(reject)
    })

    return promessa
}

getPostTitle(1)
    .then(obj => console.log(obj))
    .catch(error => console.log(error))


// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.



const getPost = id => {
    const promessa = new Promise((resolve, reject) => {
        let postData;
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(post => post.json())
            .then(post => {
                postData = post
                return fetch(`https://dummyjson.com/users/${post.userId}`)
            })
            .then(user => user.json())
            .then(user => {
                postData.user = user
                resolve(postData)
            })
            .catch(reject)
    })

    return promessa
}

const post = getPost(1)
    .then(obj => console.log(obj))
    .catch(error => console.log(error))




// 🏆 Snack 2
// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.
// 🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato. Se il numero esce due volte di fila, stampa "Incredibile!".


const lanciaDado = () => {
    return new Promise((resolve, reject) => {
        console.log("Sto lanciando il dado")
        setTimeout(() => {
            const casuale = Math.round(Math.random() * 6)
            if (casuale > 0) {
                resolve(casuale)
            }
            else {
                reject("Il dado si è incastrato")
            }
        }, 1000);

    })
}

// lanciaDado()
// .then(messaggio => console.log(messaggio))
// .catch(error => console.log(error))

// 🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato. Se il numero esce due volte di fila, stampa "Incredibile!".

function creaLanciaDado() {
    let ultimoLancio = null
    return function () {
        lanciaDado()
            .then(numero => {
                console.log(`Hai lanciato il dado e fato: ${numero}`)
                if (numero === ultimoLancio) {
                    console.log(`Incredibile, hai fatto ${numero} ancora`)
                }
                ultimoLancio = numero
            })
            .catch(error => console.log(error))


    }
}

const lancia = creaLanciaDado()
lancia()
lancia()
lancia()
lancia()
lancia()
lancia()