import './style.css'
const form=document.getElementById("registerForm")
const sikeresÜz=document.getElementById("sikeresÜzenet")

form.addEventListener("submit", function(event){
  event.preventDefault()

  form.reset()
  sikeresÜz.textContent="Sikeres regisztráció";
})