// MEMASAK MIE
function masakMie(rasa) {
    console.log("Zara memasak mie rasa " + rasa );
   return new Promise((resolve, reject) => {
     setTimeout(() => {
        if (rasa) {
            resolve("Mie rasa " + rasa + " sudah matang!");
        } else {
            reject("Gagal memasak mie");
        }
     }, 2000);
   })
}

//FUNGSI ASYNC AWAIT
async function hidangkan(){
    try {
        const mie = await masakMie("soto ");
        console.log("Zara: " + mie);
    } catch (error) {
        console.log(error);
    }
}

// JALANKAN
console.log("==== ASYNC AWAIT ====");
console.log("Raza mencuci piring");
hidangkan();
console.log("Raza: piring sudah bersih, ayo makan ");
