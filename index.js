const passwordShow = document.querySelector("#showPassword");
const copybtn = document.querySelector("#copybtn");
const lengthField = document.querySelector("#length-field");
const Uppercase = document.querySelector("#Uppercase");
const Lowercase = document.querySelector("#Lowercase");
const Numbers = document.querySelector("#Numbers");
const Symbols = document.querySelector("#Symbol");
const btnGenerating = document.querySelector(".btnGenerating");
const btnForGenerate = document.querySelector("#btnForGenerate");

let str = "";
let password = "";

const upperCaseAlpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCaseAlpha = "abcdefghijklmnopqrstuvwxyz";
const numbers1_9 = "0123456789";
const symbolsAll = "!@#$%^&*()";

btnForGenerate.addEventListener("click", () => {
  str = "";
  password = "";
  if (Uppercase.checked) {
    str += upperCaseAlpha;
  }
  if (Lowercase.checked) {
    str += lowerCaseAlpha;
  }
  if (Numbers.checked) {
    str += numbers1_9;
  }
  if (Symbols.checked) {
    str += symbolsAll;
  }
  if(!Uppercase.checked && !Lowercase.checked || !Numbers.checked || !Symbols.checked){
    alert('please add some checks')
  }

  console.log(str.length);
  for (let i = 0; i < lengthField.value; i++) {
    let index = Math.floor(Math.random() * str.length);
    password += str[index];
  }
  if (!passwordShow.value) {
    passwordShow.value = password;
  } else {
    const confirmReload = confirm("Do you want to generate a new password?");
    if (confirmReload) {
      passwordShow.value = password;
    }
  }
});

copybtn.addEventListener("click", () => {
  if (!passwordShow.value) {
    alert("First generate a password");
  } else {
    const textArea = document.createElement("textarea");
    textArea.value = passwordShow.value;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    alert("password copied");
    textArea.remove();
  }
});
