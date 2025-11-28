const User = () => {
  const name = prompt("Атыңызды жазыңыз")

  if (name === "admin") {
    alert("Кош келиңиз! Сайттын ээси ")
  } else {
    alert("Кош келиңиз биздин сайтка!")
  }
}

User();


