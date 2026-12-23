<?php
/**
 * Plugin Name: Loved by Neighbors App Editor
 * Description: Your private page for changing what the Loved by Neighbors app shows: events, deals, places to stay, prices, notices, guide places, photos, itineraries, fishing, tips, local lingo and Famous Neighbors. Open "App content" in the menu, or go to lovedbyneighbors.com/app-editor/.
 * Version: 1.1.0
 * Author: Loved by Neighbors
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

if (!defined('ABSPATH')) exit;

define('LBNE_VERSION', '1.1.0');
if (!defined('LBNE_API')) define('LBNE_API', 'https://awhleaorofugfuawykxp.supabase.co/functions/v1/app-content-admin');

/**
 * The signing key. The private half stays in this website's own database and is
 * never sent anywhere; the app's database knows only the public half.
 */
function lbne_keypair() {
    $saved = get_option('lbne_keypair');
    if (is_string($saved) && $saved !== '') {
        $pair = base64_decode($saved, true);
        if ($pair !== false && strlen($pair) === SODIUM_CRYPTO_SIGN_KEYPAIRBYTES) return $pair;
    }
    $pair = sodium_crypto_sign_keypair();
    delete_option('lbne_keypair');
    add_option('lbne_keypair', base64_encode($pair), '', 'no');
    return $pair;
}

/** Only the administrator who switched the plugin on, not every administrator. */
function lbne_allowed() {
    $owner = (int) get_option('lbne_owner');
    return $owner > 0 && get_current_user_id() === $owner && current_user_can('manage_options');
}

register_activation_hook(__FILE__, function () {
    if (!get_option('lbne_owner') && get_current_user_id()) add_option('lbne_owner', get_current_user_id(), '', 'no');
    lbne_keypair();
});

add_action('rest_api_init', function () {
    // The page's own requests. The key and the database address stay on this side.
    register_rest_route('lbn-editor/v1', '/call', [
        'methods' => 'POST',
        'permission_callback' => 'lbne_allowed',
        'callback' => 'lbne_call',
    ]);
    // Public half of the signing key. Safe to show: it can only check signatures.
    register_rest_route('lbn-editor/v1', '/key', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            if (!get_option('lbne_owner')) return new WP_Error('lbne_off', 'Not set up.', ['status' => 404]);
            $r = new WP_REST_Response(['public_key' => base64_encode(sodium_crypto_sign_publickey(lbne_keypair()))]);
            $r->header('Cache-Control', 'no-store');
            return $r;
        },
    ]);
});

function lbne_call(WP_REST_Request $request) {
    $body = $request->get_body();
    if (strlen($body) > 900000 || !is_array(json_decode($body, true))) {
        return new WP_REST_Response(['error' => 'That was too much at once.'], 422);
    }
    $time = (string) time();
    $signature = sodium_crypto_sign_detached("lbn-editor.$time.$body", sodium_crypto_sign_secretkey(lbne_keypair()));
    $res = wp_remote_post(LBNE_API, [
        'timeout' => 40,
        'redirection' => 0,
        'headers' => [
            'Content-Type' => 'application/json',
            'x-lbn-time' => $time,
            'x-lbn-signature' => base64_encode($signature),
        ],
        'body' => $body,
    ]);
    $data = is_wp_error($res) ? null : json_decode(wp_remote_retrieve_body($res), true);
    if (!is_array($data)) {
        return new WP_REST_Response(['error' => 'The app\'s database didn\'t answer. Check the list before you try again, in case it was saved.'], 502);
    }
    $status = (int) wp_remote_retrieve_response_code($res);
    // 401 here would look like a WordPress sign-in problem, so say what it is.
    if ($status === 401) return new WP_REST_Response(['error' => 'not_connected'], 503);
    $out = new WP_REST_Response($data, $status);
    $out->header('Cache-Control', 'no-store');
    return $out;
}

add_action('admin_menu', function () {
    if (!lbne_allowed()) return;
    add_menu_page('App content', 'App content', 'manage_options', 'lbn-app', 'lbne_page', 'dashicons-smartphone', 3);
});

function lbne_page() {
    if (!lbne_allowed()) wp_die('This page is private.');
    echo '<div class="wrap lbne-wrap"><h1 class="screen-reader-text">App content</h1><div id="lbne" class="lbne"><p class="lbne-wait">Loading…</p></div></div>';
}

add_action('admin_enqueue_scripts', function ($hook) {
    if ($hook !== 'toplevel_page_lbn-app') return;
    wp_enqueue_style('lbne', plugins_url('assets/lbn-editor.css', __FILE__), [], LBNE_VERSION);
    wp_enqueue_script('lbne', plugins_url('assets/lbn-editor.js', __FILE__), [], LBNE_VERSION, true);
    wp_localize_script('lbne', 'LBNE', [
        'url' => esc_url_raw(rest_url('lbn-editor/v1/call')),
        'nonce' => wp_create_nonce('wp_rest'),
    ]);
});

// Easy address to remember and to save on a phone. WordPress asks for the sign-in.
add_action('template_redirect', function () {
    $path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    if ($path !== 'app-editor') return;
    nocache_headers();
    wp_safe_redirect(admin_url('admin.php?page=lbn-app'));
    exit;
});
