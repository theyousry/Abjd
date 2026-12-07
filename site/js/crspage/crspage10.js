 $('#les1').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/yLc0Yp5QZlU?rel=0&amp;showinfo=0');
  });
   $('#les2').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/YvcVxJUtWMk?rel=0&amp;showinfo=0');
  });

   $('#les3').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/WKfnz26NTOg?rel=0&amp;showinfo=0');
  });

   $('#les4').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/EcND-e0vQKo?rel=0&amp;showinfo=0');
  });

   $('#les5').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/RloHYOcdxqE?rel=0&amp;showinfo=0');
  });

   $('#les6').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/NfhQc8So_Sk?rel=0&amp;showinfo=0');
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
