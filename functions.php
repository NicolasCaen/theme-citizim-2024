<?php
include_once 'functions/construct_old_url.php';
include_once 'functions/register_filter.php';
remove_theme_support('core-block-patterns');
function custom_default_image_sizes() {
  // Modifier la taille des miniatures (thumbnail)
  update_option('thumbnail_size_w', 300); 
  update_option('thumbnail_size_h', 300); 
  update_option('thumbnail_crop', 1);    // Rogner l'image (1 = true, 0 = false)

  // Modifier la taille "medium"
  update_option('medium_size_w', 800);  
  update_option('medium_size_h', 600);  
  update_option('medium_crop', 1); // 1 = recadrage activé

  // Modifier la taille "large"
  update_option('large_size_w', 1024);  
  update_option('large_size_h', 768);   
}
add_action('after_setup_theme', 'custom_default_image_sizes');
add_action('init', 'charger_patterns_json');

function charger_patterns_json() {
  $dossier_patterns = get_template_directory() . '/patterns_json';

  if (is_dir($dossier_patterns)) {
    $fichiers_json = glob($dossier_patterns . '/*.json');
    
    foreach ($fichiers_json as $fichier) {
      $contenu = file_get_contents($fichier);
      $pattern = json_decode($contenu, true);
      
  
      if ($pattern && isset($pattern['title'], $pattern['content'])) {
        register_block_pattern(
          $pattern['title'],
          $pattern
        );
      }
    }
  }
}

add_filter('up_cache_control_actions', 'my_custom_cache_actions');

function my_custom_cache_actions($actions) {
    $actions[] = [
        'slug' => 'flush-my-custom-cache',
        'label' => __('My Custom Cache', 'my-theme'),
        'callback' => function () {
            // Your code to flush the custom cache goes here
            // For example:
            delete_transient('my_custom_cache_transient');
            echo '<div class="notice notice-success is-dismissible"><p>' . __('My Custom Cache cleared!', 'my-theme') . '</p></div>';
        },
    ];

    return $actions;
}

function enqueue_theme_styles() {
  wp_enqueue_style('main-style', get_stylesheet_uri());
}


add_action('wp_enqueue_scripts', 'enqueue_theme_styles');
function ajouter_css_editor_gutenberg() {
  wp_enqueue_style('editor-css', get_template_directory_uri() . '/editor.css', array(), filemtime(get_template_directory() . '/editor.css'));
}

add_action('enqueue_block_editor_assets', 'ajouter_css_editor_gutenberg');

function enqueue_themes_script() {
  wp_enqueue_script(
      'theme', // Handle for the script
      get_stylesheet_directory_uri() . '/assets/js/functions.js', 
      array(), // Dependencies (empty array means no dependencies)
      null, // Version number
      true // Load in footer (true) or header (false)
  );
}
add_action('wp_enqueue_scripts', 'enqueue_themes_script');


function enqueue_gsap_assets() {
  wp_enqueue_script(
      'gsap',
      'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js',
      array(),
      '3.12.2',
      true
  );

  wp_enqueue_script(
      'gsap-scroll-trigger',
      'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js',
      array('gsap'),
      '3.12.2',
      true
  );


          wp_enqueue_script(
              'gsap-animations-mark',
              get_stylesheet_directory_uri() . '/assets/js/gsap/is-style-mark-animate.js',
              array('gsap', 'gsap-scroll-trigger'),
             null,
              true
          );

          wp_enqueue_script(
            'gsap-timeline',
            get_stylesheet_directory_uri() . '/assets/js/gsap/timeline.js',
            array('gsap', 'gsap-scroll-trigger'),
           null,
            true
        );
        wp_enqueue_script(
          'menu-fixed',
          get_stylesheet_directory_uri() . '/assets/js/gsap/menu-fixed.js',
          array('gsap', 'gsap-scroll-trigger'),
         null,
          true
      );
      wp_enqueue_script(
        'effect-gallery',
        get_stylesheet_directory_uri() . '/assets/js/gsap/effect-gallery.js',
        array('gsap', 'gsap-scroll-trigger'),
       null,
        true
    );
        


}
add_action('wp_enqueue_scripts', 'enqueue_gsap_assets');

register_meta(
  'post',
  'up_size', // Your meta key
  array(
  'label' => 'Surface',
      'show_in_rest'      => true, // Required
      'single'            => true, // Required
      'type'              => 'string',
      'sanitize_callback' => 'wp_strip_all_tags' // The name of the sanitization function
  )
);
register_meta(
  'post',
  'up_price', // Your meta key
  array(
      'show_in_rest'      => true, // Required
  'label' => 'Prix',
      'single'            => true, // Required
      'type'              => 'string',
      'sanitize_callback' => 'wp_strip_all_tags' // The name of the sanitization function
  )
);

function convert_src_to_absolute_path($content) {
  // Récupère le chemin absolu du dossier WordPress
  $wp_base_dir = ABSPATH;
  
  // Récupère l'URL du site (ex: https://example.com)
  $site_url = site_url();
  
  // Pattern pour trouver les attributs src
  $pattern = '/<img([^>]+)src=["\'](.*?)["\']/i';
  
  // Fonction de remplacement
  $content = preg_replace_callback($pattern, function($matches) use ($wp_base_dir, $site_url) {
      $attributes = $matches[1];
      $src_value = $matches[2];
      
      // Si c'est déjà un chemin absolu du serveur, on ne fait rien
      if (strpos($src_value, $wp_base_dir) === 0) {
          return $matches[0];
      }
      
      // Si c'est une URL du site, on la convertit en chemin serveur
      if (strpos($src_value, $site_url) === 0) {
          $relative_path = str_replace($site_url, '', $src_value);
          $absolute_path = $wp_base_dir . ltrim($relative_path, '/');
          return '<img' . $attributes . 'src="' . $absolute_path . '"';
      }
      
      // Si c'est un chemin relatif, on le convertit en absolu
      if (strpos($src_value, 'http') !== 0 && strpos($src_value, '//') !== 0) {
          $absolute_path = $wp_base_dir . ltrim($src_value, '/');
          return '<img' . $attributes . 'src="' . $absolute_path . '"';
      }
      
      // Pour les autres cas (URL externes), on ne change rien
      return $matches[0];
  }, $content);
  
  return $content;
}

function modifier_contenu_pdf_bien($content, $post) {
  // Vérifie qu'on est bien sur un post de type 'bien'
  if ($post->post_type !== 'bien') {
      return $content;
  }

  // === On récupère l'ID du bien ===
  $post_id = $post->ID;

  // === Création d'une nouvelle requête pour isoler le contexte ===
  $query = new WP_Query([
      'p' => $post_id,           // Recherche par ID
      'post_type' => 'bien',     // Type de post
      'posts_per_page' => 1,
  ]);

  // === Si on a trouvé le post ===
  if ($query->have_posts()) {
      $query->the_post(); // Met à jour le contexte global $pos

      $logo_id = get_theme_mod('custom_logo'); // ID de l'image du logo
      $logo_url = wp_get_attachment_image_url($logo_id, 'full'); // URL en taille originale
      // === Ici tu définis ton contenu avec les shortcodes ===
      $custom_content = '
      <div class="logo__container">
      <img class="logo" src="'.$logo_url.'" />
      <span style="float:right">[single_bien show="reference"]</span>
       [single_bien show="title"]
      
      </div>
       '.get_the_post_thumbnail( $post_id,'medium', array( 'class' => 'first-img' )).'

          [single_bien show="intro"]
          [single_bien show="description"]
          <h2>Diagnostic de Performance Énergétique</h2>
          <br><br>
      [ng1_immo_dpe view="print"]
          [banner_slider view="print"]
             
          <style>
         .logo__container{
         color:white;
         background:#313135; 
         padding :0 1rem;
         }
         .logo{
         width: 130px; display:block; position :relative;
         }
        .shortcode-single-bien__ref {
          font-weight:bold;
        }
          .first-img{
          width:100%;
          }
          .dpe-container{
            padding:2rem 0 ;
          }
          .dpe__img{
            width:40%;
            margin:5%;
          }
          h1{
          position:relative; top:-1rem;
          font-size:1.4rem;
          color:white;
    
          padding: 0;
          border:none;
  } 
          .shortcode-dpe__cols{
          display:flex; flex-wrap:wrap;}
          ul{
          list-style-position:inside;
          padding-left: 0;}
          h1>mark{
          color:#C6AA76;}
   .first-img{
   position:relative;
   top: -40px;
   margin-bottom:-30px;
   }
          .print-img{
          width:30%; margin:1.5%;}

          .print-gallery{
          margin-top:100px;}
          .img-portrait{
          aspect-ratio:4/3;
          margin-top:40px}
          </style>

      ';
     
      // === Exécute les shortcodes dans le bon contexte ===
      $processed_content = do_shortcode($custom_content);
      $processed_content= convert_src_to_absolute_path($processed_content);

      // === Nettoyage du contexte global ===
      wp_reset_postdata();

      // === Ajout optionnel d’un message introductif ===
      $final_content = '';
      $final_content .= $processed_content;

      return $final_content;
  } else {
      // === Aucun post trouvé ===
      wp_reset_postdata();
      return '<p>Erreur : Bien introuvable.</p>';
  }
}
add_filter('up_pdf_content_bien', 'modifier_contenu_pdf_bien', 10, 2);
// Cacher uniquement pour les biens
add_filter('up_pdf_show_title_bien', '__return_false');
add_filter('up_pdf_show_post_meta_bien', '__return_false');