<?php
/**
 * Runs inside the restored copy, from the command line only. Prints, as JSON,
 * the addresses of everything an anonymous visitor could open: published
 * content of public types without a password, and the archives that list it.
 */
if (PHP_SAPI !== 'cli') {
    exit(1);
}
$host = $argv[1];
$_SERVER['HTTP_HOST'] = $host;
$_SERVER['SERVER_NAME'] = $host;
$_SERVER['REQUEST_URI'] = '/';
$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['HTTPS'] = 'on';
ob_start();
require '/var/www/html/wp-load.php';
ob_end_clean();

$out = ['urls' => [home_url('/')], 'types' => [], 'attachments' => 0, 'theme' => get_stylesheet()];
foreach (get_post_types(['public' => true]) as $type) {
    if ($type === 'attachment') {
        continue;
    }
    if (!is_post_type_viewable($type)) {
        continue;
    }
    $ids = get_posts([
        'post_type' => $type,
        'post_status' => 'publish',
        'has_password' => false,
        'numberposts' => -1,
        'fields' => 'ids',
        'suppress_filters' => true,
    ]);
    $out['types'][$type] = count($ids);
    foreach ($ids as $id) {
        $out['urls'][] = get_permalink($id);
    }
}
foreach (['category', 'post_tag'] as $tax) {
    $terms = get_terms(['taxonomy' => $tax, 'hide_empty' => true]);
    foreach (is_array($terms) ? $terms : [] as $term) {
        $link = get_term_link($term);
        if (is_string($link)) {
            $out['urls'][] = $link;
        }
    }
}
$out['attachments'] = (int) array_sum((array) wp_count_attachments());
$out['urls'] = array_values(array_unique($out['urls']));
echo "\n===FFC-URLS===\n" . json_encode($out);
