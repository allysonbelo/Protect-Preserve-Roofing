<?php

if (!function_exists('abc_theme_support')) {
    function abc_theme_support()
    {
        add_theme_support('wp-block-styles');
        add_editor_style('style.css');
        add_theme_support('block-templates');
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
        wp_enqueue_style("abc-styles", get_stylesheet_directory_uri() . '/assets/css/abc-styles.css', array(), wp_get_theme()->get('Version'));

        // Fontes customizadas (fonts.css)
        wp_enqueue_style('abc-fonts', get_stylesheet_directory_uri() . '/assets/fonts/fonts.css', array(), null);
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

if (!function_exists('abc_scripts')) :
    function abc_scripts()
    {
        // wp_enqueue_script(
        //     'progress-bar',
        //     get_template_directory_uri() . '/assets/js/progress-bar.js',
        //     array(),
        //     wp_get_theme()->get('Version'),
        //     true
        // );
    }
endif;
add_action('wp_enqueue_scripts', 'abc_scripts');

/*--------------------------------------------------------
Font Preload (melhora LCP)
--------------------------------------------------------*/

add_action('wp_head', function () {
    echo '
        <link rel="preload" href="' . get_template_directory_uri() . '/assets/fonts/open-sans/OpenSans-Regular.woff2" as="font" type="font/woff2" crossorigin="anonymous">
    ';
});

// Adiciona funcionalidade de escolher se um bloco deve ser mostrado no desktop ou mobile
function meutema_enqueue_block_visibility_assets() {
    // Editor (backend)
    wp_enqueue_script(
        'meutema-block-visibility',
        get_template_directory_uri() . '/block-visibility/block-visibility.js',
        [ 'wp-blocks', 'wp-edit-post', 'wp-element', 'wp-components', 'wp-data', 'wp-hooks' ],
        null,
        true
    );

    // CSS global (frontend e editor)
    wp_enqueue_style(
        'meutema-block-visibility-style',
        get_template_directory_uri() . '/block-visibility/style.css'
    );
}
add_action( 'enqueue_block_editor_assets', 'meutema_enqueue_block_visibility_assets' );
add_action( 'wp_enqueue_scripts', 'meutema_enqueue_block_visibility_assets' );
add_action( 'enqueue_block_assets', 'meutema_enqueue_block_visibility_assets' );