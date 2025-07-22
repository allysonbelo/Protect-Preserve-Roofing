<?php
/**
 * WordPress AJAX handler for sending quote emails.
 *
 * This file should be included in your WordPress theme's functions.php
 * or in a dedicated file within your 'inc' folder, then included.
 */

// Hook into WordPress AJAX for logged-in users and non-logged-in users
add_action('wp_ajax_send_quote_email', 'handle_send_quote_email');
add_action('wp_ajax_nopriv_send_quote_email', 'handle_send_quote_email');

function handle_send_quote_email() {
    // Set the content type to JSON for the response
    header('Content-Type: application/json');

    // Verify nonce for security (highly recommended in production)
    /*
    if ( ! isset( $_POST['nonce'] ) || ! wp_verify_nonce( $_POST['nonce'], 'my_quote_form_nonce' ) ) {
        wp_send_json_error( 'Nonce verification failed.' );
        wp_die(); // Always die at the end of an AJAX handler
    }
    */

    // Collect and sanitize data from the AJAX request
    // Using null coalescing operator (??) to safely get values, defaulting to empty string
    $building_area = sanitize_text_field( $_POST['buildingArea'] ?? '' );
    $story         = sanitize_text_field( $_POST['story'] ?? '' );
    $slope         = sanitize_text_field( $_POST['slope'] ?? '' );
    $material      = sanitize_text_field( $_POST['material'] ?? '' );
    $user_name     = sanitize_text_field( $_POST['userName'] ?? '' );
    $user_email    = sanitize_email( $_POST['userEmail'] ?? '' );
    $user_phone    = sanitize_text_field( $_POST['userPhone'] ?? '' );
    // filter_var is good for boolean, ensure it's explicitly checking for 'true' or 1 if sent as string
    $data_consent  = filter_var( $_POST['dataConsent'] ?? false, FILTER_VALIDATE_BOOLEAN );
    $min_price     = sanitize_text_field( $_POST['minimumPrice'] ?? '' );
    // CORREÇÃO AQUI: Alterado 'maxPrice' para 'maximumPrice' para corresponder ao JavaScript
    $max_price     = sanitize_text_field( $_POST['maximumPrice'] ?? '' );

    // Basic validation
    // Check if all required fields are not empty and email is valid
    if ( empty($building_area) || empty($story) || empty($slope) || empty($material) ||
         empty($user_name) || !is_email($user_email) || empty($user_phone) || !$data_consent ) {
        wp_send_json_error( 'Please fill in all required fields and agree to the terms.' );
        wp_die(); // Always die at the end of an AJAX handler
    }

    // Prepare consent text
    $data_consent_text = $data_consent ? 'Agreed' : 'Not Agreed';

    // --- Email Configuration ---
    $to = 'your_email@example.com'; // IMPORTANT: Change this to your recipient email address
    $subject = 'New Roofing Quote Request from ' . $user_name;

    // Using heredoc syntax for cleaner multi-line string HTML message
    $message = <<<EOT
        <html>
        <head>
            <title>New Roofing Quote Request</title>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { width: 80%; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #f9f9f9; }
                h2 { color: #007bff; }
                ul { list-style: none; padding: 0; }
                ul li { margin-bottom: 10px; }
                .price { font-size: 1.2em; font-weight: bold; color: #28a745; }
            </style>
        </head>
        <body>
            <div class='container'>
                <h2>New Roofing Quote Request</h2>
                <p>A new quote request has been submitted through the website calculator:</p>
                <ul>
                    <li><strong>Building Area:</strong> {$building_area} sq ft</li>
                    <li><strong>Story:</strong> {$story}</li>
                    <li><strong>Slope:</strong> {$slope}</li>
                    <li><strong>Material:</strong> {$material}</li>
                    <li><strong>Minimum Estimated Price:</strong> \${$min_price}</li>
                    <li><strong>Maximum Estimated Price:</strong> \${$max_price}</li>
                </ul>
                <h3>Client Contact Information:</h3>
                <ul>
                    <li><strong>Name:</strong> {$user_name}</li>
                    <li><strong>Email:</strong> {$user_email}</li>
                    <li><strong>Phone:</strong> {$user_phone}</li>
                    <li><strong>Data Consent:</strong> {$data_consent_text}</li>
                </ul>
                <p>Please contact the client as soon as possible.</p>
            </div>
        </body>
        </html>
    EOT;

    $headers = array(
        'Content-Type: text/html; charset=UTF-8',
        'From: Your Website <contact@protectpreserveroofing.com>', // IMPORTANT: Change this to your website's email
        'Reply-To: ' . $user_name . ' <' . $user_email . '>',
    );

    // Send the email using WordPress's wp_mail function
    $mail_sent = wp_mail( $to, $subject, $message, $headers );

    if ( $mail_sent ) {
        wp_send_json_success( 'Email sent successfully!' );
    } else {
        // Log the error for debugging purposes (check your WordPress debug.log)
        error_log( 'Failed to send email: ' . print_r( $_POST, true ) );
        wp_send_json_error( 'Failed to send email.' );
    }

    // Always die at the end of an AJAX handler
    wp_die();
}