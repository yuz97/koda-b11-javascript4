let angka = 5;

for (let i = 0; i < angka; i++) {
  let text = "";
  for (let j = 1; j <= angka - i; j++) {
    text = text + " ";
  }

  for (let a = 0; a <= i; a++) {
    text = text + "* ";
  }
  console.log(text);
}
