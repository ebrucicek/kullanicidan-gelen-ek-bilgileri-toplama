// Kullanıcıdan Gelen Ek Bilgileri Toplama (Object + Rest)

let user = {
  isim: "Ayşe",
  yas: 26,
  sehir: "İstanbul",
  meslek: "Designer",
  calisiyorMu: true
};


let {isim, yas, ...restUser} = user;

console.log(isim);
console.log(yas);
console.log(restUser);