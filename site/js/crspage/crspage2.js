 $('#les1').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/UMWrWzF6jzY?rel=0&amp;showinfo=0');
  });
   $('#les2').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/2TXA16OeOLw?rel=0&amp;showinfo=0');
  });

   $('#les3').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/UlNnIQFCAEY?rel=0&amp;showinfo=0');
  });

   $('#les4').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/Wrspcui2790?rel=0&amp;showinfo=0');
  });

   $('#les5').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/3_AZdNvYpok?rel=0&amp;showinfo=0');
  });

   $('#les6').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/KuuovLcIidk?rel=0&amp;showinfo=0');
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
