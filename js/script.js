// Example starter JavaScript for disabling form submissions if there are invalid fields
// Example starter JavaScript for disabling form submissions if there are invalid fields
(function () {
    'use strict'
  
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    var forms = document.querySelectorAll('.needs-validation')
  
    // Loop over them and prevent submission
    Array.prototype.slice.call(forms)
      .forEach(function (form) {
        form.addEventListener('submit', function (event) {
          if (!form.checkValidity()) {
            event.preventDefault()
            event.stopPropagation()
          }
  
          form.classList.add('was-validated')
        }, false)
      })
  })()

  // preloader
  $(document).ready(function (params) {
    $('.js-preloader').preloadinator({
      scroll: false,
      minTime: 300,
      animation: 'fadeOut',
      animationDuration: 400,
    
    });

  
      $('.slider').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
    
      responsive: [
    
    
        {
          breakpoint: 991,
          settings: {
            autoplay: true,
            arrows:false,
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 767,
          settings: {
            autoplay: true,
            arrows:false,
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            autoplay: true,
            arrows:false,
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
        // You can unslick at a given breakpoint now by adding:
        // settings: "unslick"
        // instead of a settings object
      ]
    
    });
   
// lightbox start
lightbox.option({
  'resizeDuration': 200,
  'wrapAround': true
})

// counterUp
$('.counter').counterUp({
  delay: 10,
  time: 1000
});

});


// const faqs= document.querySelectorAll(".faq");
// faqs.forEach(faq =>{
//   faq.addEventListener("click", () =>{
//     faq.classList.toggle("active");
//   })
// })

