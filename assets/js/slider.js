jQuery(document).ready(function($) {
    $('.slider-on-mobile').each(function() {
        var options = {
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            dots: true 
        }
        $(this).slick(options);
    });
});