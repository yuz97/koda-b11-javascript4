let angka = 5;

//segitiga sama kaki
for (let i = 0; i <= angka; i++) {
  let text = "";
  for (let j = 1; j <= angka - i; j++) {
    text = text + " ";
  }

  for (let a = 0; a < i; a++) {
    text = text + "* ";
  }
  console.log(text);
}

console.log("========================================================");

// persegi
for (let i = 0; i < angka; i++) {
  let text = "";
  for (let a = 0; a < angka; a++) {
    if (i == 0 || i == angka - 1 || a == 0 || a == angka - 1) {
      text = text + "* ";
    } else {
      text = text + "  ";
    }
  }
  console.log(text);
}

console.log("========================================================");
//checkbox

for (let i = 0; i < angka; i++) {
  let text = "";
  for (let a = 0; a < angka; a++) {
    if (
      i == 0 ||
      i == angka - 1 ||
      a == 0 ||
      a == angka - 1 ||
      i + a == angka - 1
    ) {
      text = text + "* ";
    } else if (
      i == 0 ||
      i == angka + 1 ||
      a == 0 ||
      a == angka + 1 ||
      i + a == angka + 1 ||
      i == a
    ) {
      text = text + "* ";
    } else {
      text = text + "  ";
    }
  }
  console.log(text);
}

console.log("========================================================");

// segitiga siku2 terbalik
// for (let i = angka - 1; i >= 0; i--) {
//   let text = "";

//   for (let j = 1; j <= angka - i; j++) {
//     text = text + " ";
//   }

//   for (let a = 0; a <= i; a++) {
//     text = text + "* ";
//   }
//   console.log(text);
// }

for (let i = angka; i > 0; i--) {
  let text = "";
  for (let j = 1; j < angka + 1 - i; j++) {
    text = text + " ";
  }

  for (let a = 0; a < i; a++) {
    text = text + "* ";
  }
  console.log(text);
}
