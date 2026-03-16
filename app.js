let yosh = prompt("Yoshingizni kiriting:");
yosh = Number(yosh);

if (yosh >= 18) {
    console.log("Siz balog'at yoshidasiz");
} else {
    console.log("Siz hali balog'at yoshiga yetmagansiz");
}

let yil = 2026;
let tugilgan = yil - yosh;

console.log("Siz taxminan " + tugilgan + " yilda tug'ilgansiz");

alert("Rahmat!");