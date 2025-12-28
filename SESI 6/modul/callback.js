// MEMASAK MIE
function masakMie(rasa, callback) {
    console.log("Adik memasak mie rasa " + rasa );
    setTimeout(() => {
        callback("Mie rasa " + rasa + " sudah matang!");
    }, 3000);
    }

// MENGHIDANGKAN - CALLBACK
function hidangkan (Mie){
    console.log("Adik: " + Mie);
}

// JALANKAN
console.log ("==== CALLBACK ====");s
console.log("Kakak mencuci piring");
masakMie("rendang jogja", hidangkan);
console.log("Kakak: piring sudah bersih, ayo makan ");


