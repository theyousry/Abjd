
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="ie=edge">
  <title>Abjad | Sign up </title>
  <link rel="stylesheet" href="vendor/bootstrap.min.css">
  <link href="vendor/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="dist/css/style.min.css">
  <link rel="stylesheet" href="dist/css/sign-up.min.css">
  <link rel="stylesheet" href="dist/css/animate.min.css">
  <link rel="shortcut icon" type="image/x-icon" href="images/icon.ico">
  

<link rel="stylesheet" href="dist/css/layout.min.css">
</head>
<body>
  <!-- start navbar -->
    <nav id="nav" class="navbar navbar-default fixed-top navbar-expand-md nav" data-spy="affix">
    <!-- start container -->
        <div class="container">
        <div class="clearfix"></div>

        <a class="navbar-brand navbar-right" href="en-index.php">
        <img alt="Brand" style="display: inline-block;  height: 800%; margin-top: -46px" src="images/logo3.png">
        </a>
         <div class="navbar-header">
        <!-- navbar collapsing -->
         <button type="button" class="navbar-toggler navbar-toggle collapsed navbar-left" data-bs-toggle="collapse" data-bs-target="#abjaaad" aria-expanded="false">
            <span class="visually-hidden">Toggle navigation</span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
         </button>

         </div>

      <!-- toggling -->
      <div class="collapse navbar-collapse" id="abjaaad">

          <ul class="nav navbar-nav navbar-left">
            <li><a data-language-switch lang="ar" hreflang="ar" href="sign-up.php">العربية</a></li>
            <li class="signin"><a href="en-registration.html">Sign up <i class="fa fa-user"></i></a></li>
            <li><a href="en-login.html">Log in <i class="fa fa-sign-in"></i></a></li>
            <li><a href="en-about.html" style="line-height:25px;">About Abjad</a></li>

          </ul>
      </div><!-- /.navbar-collapse -->
    </div><!-- /.container -->
  </nav>

  <!-- end of navbar -->

  <!-- start form -->
    <div class="form">
        <h2> <i class='fa fa-plus'></i> Create an account </h2>

        <form class ="form" action="" method="POST">
            <div class="form-container">

                    <label>Full name</label>
                    <input type="text" placeholder="Enter your full name" name="fullname" required>

                    <label>Email address </label>
                    <input type="text" placeholder="Enter your email address " name="email" required>

                    <label> Username</label>
                    <input type="text" placeholder="Enter your username " name="username" required>

                    <label>Password </label>
                    <input type="password" placeholder="Enter your password" name="password" required>

                    <label>Confirm password </label>
                    <input type="password" placeholder="Confirm password " name="cpassword" required>

                    <input type="checkbox" checked="checked"> Remember me

                    <input type="button" name="register" id="register" value="Sign up">

            </div>
        </form>
        <h4>  Already have an account? <a href="en-registration.html"> Log in </a></h4>

    </div>
<!-- end form -->

 <!-- start of footer -->
 <section class="footer text-center">
    <div class="overlay">
      <div class="container">
        <ul class="list-unstyled footer-links">
          <li><a href="en-req-course.html">Request a course</a></li>
          <li><a href="en-privacy.html">Privacy policy</a></li>
          <li><a href="en-contact.html">Contact us</a></li>
        </ul>
        <br>
        <ul class="list-unstyled social-icons">

          <li><a href="https://twitter.com/AbjadSha"><i class="fa-brands fa-twitter fa-lg"></i></a></li>
          <li><a href="https://www.youtube.com/channel/UCcGcQ7BdUNBTWt9f67CbgDA?disable_polymer=true"><i class="fa-brands fa-youtube fa-lg"></i></a></li>
          <li><a href="https://www.facebook.com/%D8%A3%D8%A8%D8%AC%D8%AF-Abjad-144979682860981/?modal=admin_todo_tour"><i class="fa-brands fa-facebook fa-lg"></i></a></li>
        </ul>

        <div class="copyrights">
          <p>Abjad <span>8</span> <span>1</span> <span>0</span> <span>2</span></p>
          <p>All rights reserved ©</p>
        </div>
      </div>
    </div>

  </section>
  <!-- end of footer -->
  <script src="vendor/jquery.min.js"></script>
  <script src="vendor/bootstrap.bundle.min.js"></script>
  <script src="dist/js/main.min.js"></script>
  
  



</body>
</html>
