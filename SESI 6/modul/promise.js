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

// JALANKAN
console.log ("==== PROMISE ====");
console.log("Raza mencuci piring");
masakMie("soto ").then((mie)=> {
    console.log("Zara: " + mie)
});
console.log("Raza: piring sudah bersih, ayo makan ");