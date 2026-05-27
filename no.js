    const stars = document.querySelectorAll('#stars i');
    const result = document.getElementById('result');
    let rating = 0;

    stars.forEach((star, index) => {
      star.addEventListener('click', () => {
        rating = index + 1;
        updateStars(rating);
        result.textContent = `You rated this ${rating} star${rating > 1 ? 's' : ''}.`;
      });
    });

    function updateStars(rating) {
      stars.forEach((star, index) => {
        star.className = index < rating ? 'fa-solid fa-star' : 'fa-regular fa-star';
      });
    }

    const submit = document.getElementsByClassName("submit")[0];
    submit.addEventListener("click", my_function);
    function my_function() {
  window.location.href = "done.html";
}

