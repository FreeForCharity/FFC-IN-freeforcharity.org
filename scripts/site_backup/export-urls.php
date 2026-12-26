<?php
/**
 * Runs inside the restored copy, from the command line only. Prints, as JSON,
 * the addresses of everything an anonymous visitor could open: published
 * content of public types without a password, and the archives that list it.
 * Also prints when the copy was last worked on (UTC): dates and counts, with
 * titles only for content that is already public. No names, addresses or logins.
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
global $wpdb;
$rows = static function ($sql) use ($wpdb) {
    $r = $wpdb->get_results($sql, ARRAY_A);
    return is_array($r) ? $r : [];
};
$one = static function ($sql) use ($wpdb) {
    return (string) $wpdb->get_var($sql);
};
$public = "post_status='publish' AND post_password='' AND post_type IN ('" . implode("','", array_map('esc_sql', array_keys($out['types']))) . "')";
$out['dates'] = [
    'newest_published' => $rows("SELECT post_type, post_title, post_date_gmt FROM {$wpdb->posts} WHERE $public ORDER BY post_date_gmt DESC LIMIT 6"),
    'last_changed' => $rows("SELECT post_type, post_title, post_modified_gmt FROM {$wpdb->posts} WHERE $public ORDER BY post_modified_gmt DESC LIMIT 10"),
    'by_type' => $rows("SELECT post_type, COUNT(*) n, MAX(post_date_gmt) newest, MAX(post_modified_gmt) changed FROM {$wpdb->posts} WHERE $public GROUP BY post_type"),
    'not_published' => $rows("SELECT post_type, post_status, COUNT(*) n, MAX(post_modified_gmt) changed FROM {$wpdb->posts} WHERE post_status IN ('draft','pending','private','future','trash') GROUP BY post_type, post_status"),
    'last_uploads' => $rows("SELECT post_mime_type, post_date_gmt FROM {$wpdb->posts} WHERE post_type='attachment' ORDER BY post_date_gmt DESC LIMIT 5"),
    'last_saved_revision' => $one("SELECT MAX(post_modified_gmt) FROM {$wpdb->posts} WHERE post_type='revision'"),
    'last_open_in_editor' => gmdate('Y-m-d H:i:s', (int) $one("SELECT MAX(CAST(SUBSTRING_INDEX(meta_value, ':', 1) AS UNSIGNED)) FROM {$wpdb->postmeta} WHERE meta_key='_edit_lock'")),
    'accounts_by_role' => count_users()['avail_roles'],
];
$login = 0;
foreach ($wpdb->get_col("SELECT meta_value FROM {$wpdb->usermeta} WHERE meta_key='session_tokens'") as $v) {
    foreach ((array) maybe_unserialize($v) as $t) {
        $login = max($login, is_array($t) ? (int) ($t['login'] ?? 0) : 0);
    }
}
$out['dates']['last_sign_in_still_on_record'] = $login ? gmdate('Y-m-d H:i:s', $login) : null;
$out['urls'] = array_values(array_unique($out['urls']));
echo "\n===FFC-URLS===\n" . json_encode($out);
