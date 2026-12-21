<?php
/**
 * Plugin Name: Loved by Neighbors Visitor
 * Description: Visiting Naples pages for lovedbyneighbors.com: events calendar, deals, beach today, places to stay, visitor email signup and the app landing page. Reads the same Supabase database as the Loved by Neighbors app.
 * Version: 1.0.0
 * Author: Loved by Neighbors
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

if (!defined('ABSPATH')) exit;

define('LBNV_VERSION', '1.0.0');
define('LBNV_SUPABASE_URL', 'https://awhleaorofugfuawykxp.supabase.co');
// Public anon key, the same one the site's pages already use. Row level security limits it to public data.
define('LBNV_SUPABASE_ANON', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3aGxlYW9yb2Z1Z2Z1YXd5a3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3Njc5MDUsImV4cCI6MjExMjM0MzkwNX0.bT0Xh5Yzi-nZBVEaTfpP-cvVENzcUdMq_08FmWPPns8');
define('LBNV_PLAY_URL', 'https://play.google.com/store/apps/details?id=com.lovedbyneighbors.app');

function lbnv_assets() {
    static $done = false;
    if ($done) return;
    $done = true;
    wp_enqueue_style('lbnv', plugins_url('assets/lbn-visitor.css', __FILE__), [], LBNV_VERSION);
    wp_enqueue_script('lbnv', plugins_url('assets/lbn-visitor.js', __FILE__), [], LBNV_VERSION, true);
    wp_localize_script('lbnv', 'LBNV', [
        'url' => LBNV_SUPABASE_URL,
        'key' => LBNV_SUPABASE_ANON,
        'play' => LBNV_PLAY_URL,
    ]);
}

function lbnv_box($kind, $atts = []) {
    lbnv_assets();
    $data = '';
    foreach ($atts as $k => $v) $data .= ' data-' . esc_attr($k) . '="' . esc_attr($v) . '"';
    return '<div class="lbnv" data-lbnv="' . esc_attr($kind) . '"' . $data . '><p class="lbnv-loading">Loading…</p></div>';
}

// [lbn_events limit="50" kind="" area=""]  Events calendar from public.events
add_shortcode('lbn_events', function ($a) {
    $a = shortcode_atts(['limit' => '100', 'kind' => '', 'area' => ''], $a);
    return lbnv_box('events', $a);
});
// [lbn_deals]  Current deals from public.deals
add_shortcode('lbn_deals', function () { return lbnv_box('deals'); });
// [lbn_stays]  Hotels, resorts and vacation rentals (Places to stay categories)
add_shortcode('lbn_stays', function () { return lbnv_box('stays'); });
// [lbn_beach_today]  Weather, sunset, water temperature, red tide and webcam links
add_shortcode('lbn_beach_today', function () { return lbnv_box('beach'); });
// [lbn_visitor_signup]  Visitor email list (public.subscribers, source web-visitor)
add_shortcode('lbn_visitor_signup', function () { return lbnv_box('signup'); });
// [lbn_app_badge]  Get the app (Android) / use the website (iPhone)
add_shortcode('lbn_app_badge', function () { return lbnv_box('app'); });
// [lbn_guide_teaser]  What's inside the paid app guide
add_shortcode('lbn_guide_teaser', function () { return lbnv_box('teaser'); });

/** Pages created on activation, only if the address is free. */
function lbnv_pages() {
    return [
        'visit-naples' => [
            'title' => 'Visiting Naples',
            'content' => "<!-- wp:paragraph --><p>Beaches, sunsets, events and the places locals actually go, from the people who run Naples' 22 Neighbors groups.</p><!-- /wp:paragraph -->\n[lbn_app_badge]\n[lbn_beach_today]\n<!-- wp:heading --><h2>What's on</h2><!-- /wp:heading -->\n[lbn_events limit=\"8\"]\n<!-- wp:paragraph --><p><a href=\"/naples-events/\">See all events</a> · <a href=\"/naples-deals/\">Deals</a> · <a href=\"/places-to-stay/\">Places to stay</a></p><!-- /wp:paragraph -->\n[lbn_guide_teaser]\n[lbn_visitor_signup]",
        ],
        'naples-events' => [
            'title' => "What's On in Naples",
            'content' => "<!-- wp:paragraph --><p>Festivals, shows, concerts and markets around Naples and Southwest Florida.</p><!-- /wp:paragraph -->\n[lbn_events]\n[lbn_visitor_signup]",
        ],
        'naples-deals' => [
            'title' => 'Naples Deals',
            'content' => "<!-- wp:paragraph --><p>Specials and promo codes from local businesses.</p><!-- /wp:paragraph -->\n[lbn_deals]",
        ],
        'places-to-stay' => [
            'title' => 'Places to Stay in Naples',
            'content' => "<!-- wp:paragraph --><p>Hotels, resorts and vacation rentals, recommended by neighbors.</p><!-- /wp:paragraph -->\n[lbn_stays]",
        ],
        'app' => [
            'title' => 'Get the Loved by Neighbors App',
            'content' => "[lbn_app_badge]\n[lbn_guide_teaser]\n[lbn_beach_today]\n[lbn_visitor_signup]",
        ],
    ];
}

register_activation_hook(__FILE__, function () {
    foreach (lbnv_pages() as $slug => $p) {
        if (get_page_by_path($slug, OBJECT, 'page')) continue;
        wp_insert_post([
            'post_type' => 'page',
            'post_status' => 'publish',
            'post_name' => $slug,
            'post_title' => $p['title'],
            'post_content' => $p['content'],
        ]);
    }
});
