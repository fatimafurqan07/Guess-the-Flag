  const btn = document.getElementsByClassName("btn")[0];
  const my_btn = document.getElementsByClassName("my_btn")[0];

  btn.addEventListener("click", my_function);
    function my_function() {
  window.location.href = "game.html";
}

my_btn.addEventListener("click", no);
    function no(){
        window.location.href = "no.html";
    }

