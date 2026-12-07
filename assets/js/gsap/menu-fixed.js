// Chargements nécessaires :
// <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

document.addEventListener('DOMContentLoaded', function () {
  // Référence à notre menu
  const menuContainer = document.querySelector('.menu-container');
  menuContainer.style.zIndex = "1000";
  // menuContainer.style.background="White";


  document.addEventListener('DOMContentLoaded', function () {
    // Référence à notre menu
    const menuContainer = document.querySelector('.menu-container');

    if (!menuContainer) return;

    // On crée un placeholder avec la même hauteur que le menu
    const placeholder = document.createElement('div');
    placeholder.className = 'menu-placeholder';

    // On insère le placeholder juste avant le menu
    menuContainer.parentNode.insertBefore(placeholder, menuContainer);

    // On initialise ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Variables pour suivre la direction du scroll et l'état du menu
    let lastScrollTop = 0;
    let isFixed = false;
    let menuOriginalTop = 0;
    let menuPassed = false;

    // Récupérer la position initiale du menu
    menuOriginalTop = menuContainer.getBoundingClientRect().top + window.pageYOffset;

    function handleScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const menuHeight = menuContainer.offsetHeight;

      // Déterminer si on scrolle vers le bas ou vers le haut
      const scrollingDown = scrollTop > lastScrollTop;

      // On vérifie si on a dépassé la position du menu
      if (scrollTop > menuOriginalTop) {
        menuPassed = true;
      }

      // Mettre à jour la hauteur du placeholder
      placeholder.style.height = isFixed ? `${menuHeight}px` : '0px';

      // Si on a dépassé le menu et qu'on scrolle vers le haut et que le menu n'est pas fixé
      if (menuPassed && !scrollingDown && !isFixed) {
        // On fixe le menu
        menuContainer.style.position = 'fixed';
        menuContainer.style.top = '0';
        menuContainer.style.left = '0';
        menuContainer.style.width = '100%';
        menuContainer.style.zIndex = '1000';
        placeholder.style.height = `${menuHeight}px`;
        isFixed = true;
      }
      // Si on scrolle vers le bas OU (on scrolle vers le haut et on est revenu au début)
      else if ((scrollingDown && isFixed) || (!scrollingDown && scrollTop <= menuOriginalTop && isFixed)) {
        // On remet le menu à sa position initiale
        menuContainer.style.position = '';
        menuContainer.style.top = '';
        menuContainer.style.left = '';
        menuContainer.style.width = '';
        menuContainer.style.zIndex = '';
        placeholder.style.height = '0px';
        isFixed = false;

        // Si on est revenu au début, on réinitialise menuPassed
        if (scrollTop <= menuOriginalTop) {
          menuPassed = false;
        }
      }

      // On met à jour la dernière position de scroll
      lastScrollTop = scrollTop;
    }

    // On utilise ScrollTrigger pour une gestion plus performante
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: handleScroll,
      // Ces options permettent de suivre le scroll même hors de la zone du trigger
      markers: false,
      invalidateOnRefresh: true
    });

    // Initialisation
    handleScroll();

    // Gestion du redimensionnement
    window.addEventListener('resize', function () {
      menuOriginalTop = placeholder.offsetTop;
      if (isFixed) {
        placeholder.style.height = `${menuContainer.offsetHeight}px`;
      }
    });
  });
  if (!menuContainer) return;

  // On crée un placeholder avec la même hauteur que le menu
  const placeholder = document.createElement('div');
  placeholder.className = 'menu-placeholder';

  // On insère le placeholder juste avant le menu
  menuContainer.parentNode.insertBefore(placeholder, menuContainer);

  // On initialise ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Variables pour suivre la direction du scroll et l'état du menu
  let lastScrollTop = 0;
  let isFixed = false;
  let menuOriginalTop = 0;
  let menuPassed = false;

  // Récupérer la position initiale du menu
  menuOriginalTop = menuContainer.getBoundingClientRect().top + window.pageYOffset;

  function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const menuHeight = menuContainer.offsetHeight;

    // Déterminer si on scrolle vers le bas ou vers le haut
    const scrollingDown = scrollTop > lastScrollTop;

    // On vérifie si on a dépassé la position du menu
    if (scrollTop > menuOriginalTop) {
      menuPassed = true;
    }

    // Mettre à jour la hauteur du placeholder
    placeholder.style.height = isFixed ? `${menuHeight}px` : '0px';

    // Si on a dépassé le menu et qu'on scrolle vers le haut et que le menu n'est pas fixé
    if (menuPassed && !scrollingDown && !isFixed) {
      // On fixe le menu
      menuContainer.style.position = 'fixed';
      menuContainer.style.top = '0';
      menuContainer.style.left = '0';
      menuContainer.style.width = '100%';
      menuContainer.style.zIndex = '1000';
      placeholder.style.height = `${menuHeight}px`;
      isFixed = true;
    }
    // Si on scrolle vers le bas OU (on scrolle vers le haut et on est revenu au début)
    else if ((scrollingDown && isFixed) || (!scrollingDown && scrollTop <= menuOriginalTop && isFixed)) {
      // On remet le menu à sa position initiale
      menuContainer.style.position = '';
      menuContainer.style.top = '';
      menuContainer.style.left = '';
      menuContainer.style.width = '';
      menuContainer.style.zIndex = '';
      placeholder.style.height = '0px';
      isFixed = false;

      // Si on est revenu au début, on réinitialise menuPassed
      if (scrollTop <= menuOriginalTop) {
        menuPassed = false;
      }
    }

    // On met à jour la dernière position de scroll
    lastScrollTop = scrollTop;
  }

  // On utilise ScrollTrigger pour une gestion plus performante
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: handleScroll,
    // Ces options permettent de suivre le scroll même hors de la zone du trigger
    markers: false,
    invalidateOnRefresh: true
  });

  // Initialisation
  handleScroll();

  // Gestion du redimensionnement
  window.addEventListener('resize', function () {
    menuOriginalTop = placeholder.offsetTop;
    if (isFixed) {
      placeholder.style.height = `${menuContainer.offsetHeight}px`;
    }
  });
});
