<?php

require_once get_template_directory() . '/inc/email-handler.php';

if (!function_exists('abc_theme_support')) {
    function abc_theme_support()
    {
        add_theme_support('wp-block-styles');
        add_editor_style('style.css');
        add_theme_support('block-templates');
        add_theme_support( 'align-wide' );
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
        wp_enqueue_style('abc-style', get_stylesheet_uri(), array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-styles", get_stylesheet_directory_uri() . '/assets/css/ppr-styles.css', array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-calc-style", get_stylesheet_directory_uri() . '/assets/css/calculator-form.css', array(), wp_get_theme()->get('Version'));
        wp_enqueue_style("ppr-wp-forms", get_stylesheet_directory_uri() . '/assets/css/ppr-wp-forms.css', array(), wp_get_theme()->get('Version'));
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
            'header-js', // Handle do script
            get_template_directory_uri() . '/assets/js/header.js',
            array(),
            wp_get_theme()->get('Version'),
            true // This 'true' means it loads in the footer, right before </body>
        );

        // --- ADIÇÃO CRÍTICA: Localiza ajaxurl para o script 'header-js' ---
        wp_localize_script(
            'header-js', // O handle do script ao qual você está anexando 'ajaxurl'
            'ajaxurl',   // O nome da variável JavaScript que será criada
            admin_url('admin-ajax.php') // O valor da variável (a URL do AJAX do WordPress)
        );
        // ------------------------------------------------------------------

        wp_enqueue_script(
            'calc-form-js', // Handle do script
            get_template_directory_uri() . '/assets/js/calculator-form.js',
            array(),
            wp_get_theme()->get('Version'),
            true // This 'true' means it loads in the footer, right before </body>
        );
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
function ppr_exclude_pages_from_search( $query ) {
    if ( $query->is_search() && $query->is_main_query() && !is_admin() ) {
        $query->set( 'post_type', 'post' ); // Garante que só posts apareçam
    }
}
add_action( 'pre_get_posts', 'ppr_exclude_pages_from_search' );