$(document).ready(function() {
    
    $('.slider').owlCarousel({
        loop: true ,
        margin: 10 ,
        nav: false ,
        rtl: true ,
        autoplay:true ,
        autoplayTimeout: 3000 ,
        autoplayHoverPause:false ,
        responsive:{
            0:{
                items:1
            },
            600:{
                items:1
            },
            1000:{
                items:1
            }
        }
    });
    $(".toggle_password").click(function() {
        var type = $(this).siblings(".password") ;
        if(type.attr("type") == "password"){
            type.attr("type" , "text") ;
            $(this).text("اخفاء");
        }
        else if(type.attr("type") == "text"){
            type.attr("type" , "password") ;
            $(this).text("اظهار");
        }
    });
    $(".ModelComment").click(function() {
        var action = $(this).data("model") ;
        if(action == "show") {
            $(".comment_model").fadeIn().addClass("active");
        }else if(action == "close") {
            $(".comment_model").hide().removeClass("active");
        }   
    });
    $(window).scroll(function() {
        if($(this).scrollTop() > 100 ){
            $(".button_go_top_top").show();
        }else {
            $(".button_go_top_top").fadeOut();
        }   
    });
    $(".button_go_top_top").click(function() {
        $("html, body").animate({scrollTop: 0}, 900);
        return false ;
    });
    // =========================================
    setInterval(function() {
        $(".notification_primary").fadeIn(900).delay(5000).fadeOut();
    }, 6000);
    
    $(".close_notification").click(function() {
        $(".notification_primary").fadeOut();
    });
   

});
