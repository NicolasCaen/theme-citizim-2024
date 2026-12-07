document.addEventListener('DOMContentLoaded', function() {
    // Sélectionne tous les éléments input avec un placeholder
    const inputs = document.querySelectorAll('input[placeholder]');
    
    inputs.forEach(input => {
      // Vérifie si le placeholder contient "RECHERCHER" (insensible à la casse)
      if (input.placeholder.toUpperCase() === 'RECHERCHER') {
        input.placeholder = 'Rechercher'; // Remplace par la version corrigée
      }
    });
  });
//IMPRESSION

document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner tous les liens avec href="#fiche"
    const printLinks = document.querySelectorAll('a[href="#fiche"]');
    
    // Ajouter un écouteur d'événement à chaque lien
    printLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault(); // Empêcher le comportement par défaut du lien
        
        // Lancer l'impression
        window.print();
      });
    });
  });

document.addEventListener('DOMContentLoaded', function () {
    // Fonction pour mettre à jour la hauteur du header
    function updateHeaderHeight() {
        const header = document.querySelector('header.wp-block-template-part'); // Sélecteur du header
        if (header) {
            const headerHeight = header.offsetHeight;
            document.body.style.setProperty('--header-height', `${headerHeight}px`);
        }
    }

    // Mettre à jour initialement
    updateHeaderHeight();

    // Mettre à jour lors du redimensionnement de la fenêtre
    window.addEventListener('resize', updateHeaderHeight);

    // GESTION DU MENU SANS INTERACTIVITY

    document.querySelector('.wp-block-navigation').removeAttribute('data-wp-interactive');

    // Ajouter la gestion du menu responsive
    const menuOpenBtn = document.querySelector('.wp-block-navigation__responsive-container-open');
    const menuContainer = document.querySelector('.wp-block-navigation__responsive-container');
    const menuCloseBtn = document.querySelector('.wp-block-navigation__responsive-container-close');

    menuOpenBtn.addEventListener('click', () => {
        menuContainer.classList.add('is-menu-open');
        document.documentElement.classList.add('has-modal-open');
    });

    menuCloseBtn.addEventListener('click', () => {
        menuContainer.classList.remove('is-menu-open');
        document.documentElement.classList.remove('has-modal-open');
    });


});

(function($){
    

   $(document).ready(function($) {
        function initSlickMobile() {
            if ($(window).width() < 500) { // 500px ou breakpoint mobile de votre choix
                $('.slick-on-mobile').each(function() {
                    if (!$(this).hasClass('slick-initialized')) {
                        $(this).slick({
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            arrows: false,
                            dots: true,
                            swipe: true,
                            swipeToSlide: true,
                            variableWidth: true,
                            touchMove: true,
                            infinite: true,
                            touchThreshold: 5, // Valeur par défaut est 5, essayez d'ajuster
                            draggable: true
                        });
                    }
                });
            } else {
                $('.slick-on-mobile').each(function() {
                    if ($(this).hasClass('slick-initialized')) {
                        $(this).slick('unslick');
                    }
                });
            }
        }
    
        // Initialisation au chargement
        initSlickMobile();
        
        // Réinitialisation lors du redimensionnement de la fenêtre
        $(window).on('resize', function() {
            initSlickMobile();
        });
    });
})(jQuery);