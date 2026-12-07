 $('#les1').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/Y2EcekcJbxY?rel=0&amp;showinfo=0');
  });
   $('#les2').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/amx57KvGs7c?rel=0&amp;showinfo=0');
  });

   $('#les3').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/wCk_FKpfWnc?rel=0&amp;showinfo=0');
  });

   $('#les4').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/-VjuII1tK6c?rel=0&amp;showinfo=0');
  });

   $('#les5').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/LgFdka6A74o?rel=0&amp;showinfo=0');
  });

   $('#les6').on("click", function () {
      $('#hyperRedirect').attr('src', 'https://www.youtube.com/embed/Id5K3-GQuxw?rel=0&amp;showinfo=0');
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
