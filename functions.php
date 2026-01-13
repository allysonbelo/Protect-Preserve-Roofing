<?php

require_once get_template_directory() . '/inc/email-handler.php';

if (!function_exists('abc_theme_support')) {
    function abc_theme_support()
    {
        add_theme_support('wp-block-styles');
        add_editor_style('style.css');
        add_theme_support('block-templates');
        add_theme_support('align-wide');
        add_theme_support('editor-styles');
        add_theme_support('responsive-embeds');
    }
}
add_action('after_setup_theme', 'abc_theme_support');

/*--------------------------------------------------------
Enqueue Styles
--------------------------------------------------------*/

if (!function_exists('abc_styles')) :
    function abc_styles()
    {
        // Estilos principais
        // wp_enqueue_style("ppr-styles", get_stylesheet_directory_uri() . '/assets/css/ppr-styles.css', array(), wp_get_theme()->get('Version'));
        // wp_enqueue_style("ppr-calc-style", get_stylesheet_directory_uri() . '/assets/css/calculator-form.css', array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-wp-forms", get_stylesheet_directory_uri() . '/assets/css/ppr-wp-forms.css', array(), wp_get_theme()->get('Version'));
        // wp_enqueue_style("ppr-animations", get_stylesheet_directory_uri() . '/assets/css/animations.css', array(), wp_get_theme()->get('Version'));
        // wp_enqueue_style("ppr-faq", get_stylesheet_directory_uri() . '/assets/css/faq.css', array(), wp_get_theme()->get('Version'));

        // minified
        wp_enqueue_style("ppr-styles", get_stylesheet_directory_uri() . '/assets/css/ppr-styles.min.css', array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-calc-style", get_stylesheet_directory_uri() . '/assets/css/calculator-form.min.css', array(), wp_get_theme()->get('Version'));
        // wp_enqueue_style("ppr-wp-forms", get_stylesheet_directory_uri() . '/assets/css/ppr-wp-forms.min.css', array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-animations", get_stylesheet_directory_uri() . '/assets/css/animations.min.css', array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-faq", get_stylesheet_directory_uri() . '/assets/css/faq.min.css', array(), wp_get_theme()->get('Version'));
    }
endif;
add_action('wp_enqueue_scripts', 'abc_styles');

if (!function_exists('abc_block_styles')) :
    function abc_block_styles()
    {
        wp_enqueue_style(
            'abc-block-editor',
            get_stylesheet_directory_uri() . '/assets/css/abc-block-editor.css',
            array(),
            wp_get_theme()->get('Version')
        );
    }
endif;
add_action('enqueue_block_editor_assets', 'abc_block_styles');

/*--------------------------------------------------------
Enqueue Scripts
--------------------------------------------------------*/

// Verifica se a função 'ppr_scripts' já existe para evitar redeclarações
if (!function_exists('ppr_scripts')) :
    /**
     * Enfileira os scripts e estilos personalizados do tema.
     */
    function ppr_scripts()
    {
        wp_enqueue_script(
            'ppr-header', // Handle do script
            get_template_directory_uri() . '/assets/js/header.js',
            array(),
            wp_get_theme()->get('Version'),
            true // This 'true' means it loads in the footer, right before </body>
        );

        wp_enqueue_script(
            'ppr-animate',
            get_template_directory_uri() . '/assets/js/animate.js',
            array(),
            wp_get_theme()->get('Version'),
            true
        );

        wp_enqueue_script(
            'ppr-video-player',
            get_template_directory_uri() . '/assets/js/video-player.js',
            array(),
            wp_get_theme()->get('Version'),
            true
        );

        wp_enqueue_script(
            'ppr-faq',
            get_template_directory_uri() . '/assets/js/faq.js',
            array(),
            wp_get_theme()->get('Version'),
            true
        );

        wp_enqueue_script(
            'cards-review',
            get_template_directory_uri() . '/assets/js/cards-review.js',
            array(),
            wp_get_theme()->get('Version'),
            true
        );

        wp_enqueue_script(
            'hide-elements-mobile',
            get_template_directory_uri() . '/assets/js/hide-elements-mobile.js',
            array(),
            wp_get_theme()->get('Version'),
            true
        );

        wp_enqueue_script(
            'remove-script-financeing',
            get_template_directory_uri() . '/assets/js/remove-script-out-of-us.js',
            array(),
            wp_get_theme()->get('Version'),
            true
        );

        // --- ADIÇÃO CRÍTICA: Localiza ajaxurl para o script 'header-js' ---
        // wp_localize_script(
        //     'header',
        //     'ajaxurl',
        //     admin_url('admin-ajax.php')
        // );
        // ------------------------------------------------------------------
    }
endif;

// Adiciona a função 'ppr_scripts' ao hook 'wp_enqueue_scripts'
add_action('wp_enqueue_scripts', 'ppr_scripts');

/*--------------------------------------------------------
Font Preload (melhora LCP)
--------------------------------------------------------*/

add_action('wp_head', function () {
    echo '
        <link rel="preload" href="' . get_template_directory_uri() . '/assets/fonts/montserrat/normal/Montserrat-Normal-Latin.woff2" as="font" type="font/woff2" crossorigin="anonymous">
    ';
});

// Adiciona funcionalidade de escolher se um bloco deve ser mostrado no desktop ou mobile
function meutema_enqueue_block_visibility_assets()
{
    // Editor (backend)
    wp_enqueue_script(
        'meutema-block-visibility',
        get_template_directory_uri() . '/block-visibility/block-visibility.js',
        ['wp-blocks', 'wp-edit-post', 'wp-element', 'wp-components', 'wp-data', 'wp-hooks'],
        null,
        true
    );

    // CSS global (frontend e editor)
    wp_enqueue_style(
        'meutema-block-visibility-style',
        get_template_directory_uri() . '/block-visibility/style.css'
    );
}
add_action('enqueue_block_editor_assets', 'meutema_enqueue_block_visibility_assets');
add_action('wp_enqueue_scripts', 'meutema_enqueue_block_visibility_assets');
add_action('enqueue_block_assets', 'meutema_enqueue_block_visibility_assets');

// Excluir páginas dos resultados de busca
function ppr_exclude_pages_from_search($query)
{
    if ($query->is_search() && $query->is_main_query() && !is_admin()) {
        $query->set('post_type', 'post'); // Garante que só posts apareçam
    }
}
add_action('pre_get_posts', 'ppr_exclude_pages_from_search');

// Remover camp de website

add_filter('comment_form_default_fields', 'unset_url_field');
function unset_url_field($fields)
{
    if (isset($fields['url'])) {
        unset($fields['url']);
    }
    return $fields;
}

function gtm_head_code()
{
?>
    <!-- Google Tag Manager -->
    <script>
        (function(w, d, s, l, i) {
            w[l] = w[l] || [];
            w[l].push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
            });
            var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s),
                dl = l != 'dataLayer' ? '&l=' + l : '';
            j.async = true;
            j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
            f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', 'GTM-NP533HXB');
    </script>
    <!-- End Google Tag Manager -->
<?php
}
add_action('wp_head', 'gtm_head_code');

function gtm_body_code()
{
?>
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NP533HXB"
            height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
<?php
}
add_action('wp_body_open', 'gtm_body_code');

function theme_google_maps_scripts() {

    wp_enqueue_script(
        'google-maps',
        get_template_directory_uri() . '/assets/js/google-maps.js',
        [],
        wp_get_theme()->get('Version'),
        true
    );

    wp_enqueue_script(
        'google-maps-api',
        'https://maps.googleapis.com/maps/api/js?key=API_KEY_HERE&callback=initMap',
        [],
        null,
        true
    );
}
add_action('wp_enqueue_scripts', 'theme_google_maps_scripts');