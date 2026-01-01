const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"]

//1
console.log(aldeanos[3]);

//2
aldeanos.push("Cervasio");

//3
aldeanos[0] = "Bambina";

//4
aldeanos.reverse();

//5
const indexNarciso = aldeanos.indexOf("Narciso");
if (indexNarciso !== -1) aldeanos.splice(indexNarciso, 1, "Canela");

//6
console.log (aldeanos[aldeanos.length - 1]);
console.log(aldeanos);