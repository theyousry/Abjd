 $('#les1').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/_i21QKGFivM?rel=0&amp;showinfo=0');
  });
   $('#les2').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/-yhDeEwwKec?rel=0&amp;showinfo=0');
  });

   $('#les3').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/0ebKkwr5JXE?rel=0&amp;showinfo=0');
  });

   $('#les4').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/Pj00QmP6_dU?rel=0&amp;showinfo=0');
  });

   $('#les5').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/Pj00QmP6_dU?rel=0&amp;showinfo=0');
  });

   $('#les6').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/3xsMwzVnI2g?rel=0&amp;showinfo=0');
  });

  $('.rating-star').on("click", function() {
    $(this).parents('.rating').find('.rating-star').removeClass('checked');
    $(this).addClass('checked');
});

$('.heart').on("click", function() {
  $(this).parents('.love').find('.heart').removeClass('checked');
  $(this).addClass('fav');
});
$('.send').on("click", function() {
  alert(document.documentElement.lang === "en" ? "Your message has been sent. Thank you!" : "لقد تم ارسال الرسالة!! شكراً لك");
});
