var confirmElement = document.querySelector(".confirm");

function closePage(){
  clearClassList();
}

function openPage(page){
  clearClassList();
  var classList = confirmElement.classList;
  classList.add("page_open");
  classList.add("page_" + page + "_open");
}

function clearClassList(){
  var classList = confirmElement.classList;
  classList.remove("page_open");
  classList.remove("page_1_open");
  classList.remove("page_2_open");
  classList.remove("page_3_open");
}

var options = { year: 'numeric', month: 'numeric', day: 'numeric' };

// ⏰ Zegar
function updateClock() {
  const date = new Date();
  const timeElement = document.getElementById("time");
  if (timeElement) {
    timeElement.innerHTML = "Czas: " + date.toLocaleTimeString() + " " + date.toLocaleDateString("pl-PL", options);
  }
}
updateClock(); // uruchom raz
setInterval(updateClock, 1000); // aktualizuj co sekundę

// rozwijane dane
var unfold = document.querySelector(".info_holder");
unfold.addEventListener('click', () => {
  unfold.classList.toggle("unfolded");
});

// domyślne dane
var defaultData = {
  name: "Wiktor",
  surname: "Śliwiński",
  nationality: "Polskie",
  birthday: "23.07.2007",
  familyName: "Śliwiński",
  sex: "m",
  fathersFamilyName: "Śliwiński",
  mothersFamilyName: "Kaczmarek",
  birthPlace: "Koszalin",
  countryOfBirth: "Polska",
  adress1: "Karola Szymanowskiego 36A",
  adress2: "05-092",
  city: "Łomianki Dolne",
  image: "https://i.imgur.com/IYrUDn1.png"
};

// zapis danych do localStorage przy pierwszym wejściu
if (!localStorage.getItem("cardData")) {
  localStorage.setItem("cardData", JSON.stringify(defaultData));
}

var data = JSON.parse(localStorage.getItem("cardData"));

// ustawienie zdjęcia
if (data.image) {
  const ownImage = document.querySelector(".id_own_image");
  if (ownImage) ownImage.style.backgroundImage = `url(${data.image})`;

  const idImage = document.querySelector(".id_image");
  if (idImage) idImage.src = data.image;
}

// przetwarzanie daty urodzenia
var birthdaySplit = data.birthday.split(".");
var day = parseInt(birthdaySplit[0]);
var month = parseInt(birthdaySplit[1]);
var year = parseInt(birthdaySplit[2]);

var birthdayDate = new Date();
birthdayDate.setDate(day)
birthdayDate.setMonth(month - 1)
birthdayDate.setFullYear(year)

var formattedBirthday = birthdayDate.toLocaleDateString("pl-PL", options);
var sexLabel = data.sex === "m" ? "Mężczyzna" : "Kobieta";

// wpisanie danych na kartę
setData("name", data.name.toUpperCase());
setData("surname", data.surname.toUpperCase());
setData("nationality", data.nationality.toUpperCase());
setData("birthday", formattedBirthday);
setData("familyName", data.familyName);
setData("sex", sexLabel);
setData("fathersFamilyName", data.fathersFamilyName);
setData("mothersFamilyName", data.mothersFamilyName);
setData("birthPlace", data.birthPlace);
setData("countryOfBirth", data.countryOfBirth);
setData("adress", "ul. " + data.adress1 + "<br>" + data.adress2 + " " + data.city);

// adres zameldowania – data
if (!localStorage.getItem("homeDate")) {
  var homeDay = getRandom(1, 25);
  var homeMonth = getRandom(0, 12);
  var homeYear = getRandom(2012, 2019);

  var homeDate = new Date();
  homeDate.setDate(homeDay);
  homeDate.setMonth(homeMonth);
  homeDate.setFullYear(homeYear)

  localStorage.setItem("homeDate", homeDate.toLocaleDateString("pl-PL", options))
}

document.querySelector(".home_date").innerHTML = localStorage.getItem("homeDate")

// pesel generowany lokalnie
if (parseInt(year) >= 2000){
  month = 20 + month;
}

var later = (sexLabel.toLowerCase() === "mężczyzna") ? "0295" : "0382";

if (day < 10) day = "0" + day;
if (month < 10) month = "0" + month;

var pesel = year.toString().substring(2) + month + day + later + "7";
setData("pesel", pesel)

// aktualizacja daty ostatniej zmiany
if (!localStorage.getItem("update")) {
  localStorage.setItem("update", "24.12.2024")
}
var updateText = document.querySelector(".bottom_update_value");
updateText.innerHTML = localStorage.getItem("update");

var updateBtn = document.querySelector(".update");
updateBtn.addEventListener('click', () => {
  const newDate = new Date().toLocaleDateString("pl-PL", options);
  localStorage.setItem("update", newDate);
  updateText.innerHTML = newDate;
  scroll(0, 0);
});

// funkcje pomocnicze
function setData(id, value){
  const el = document.getElementById(id);
  if (el) el.innerHTML = value;
}

function getRandom(min, max) {
  return parseInt(Math.random() * (max - min) + min);
}
