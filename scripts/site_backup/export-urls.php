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
// Signs that something was added by a stranger: counts, and hosts named in content.
$like = static function ($col, $words) use ($wpdb) {
    return '(' . implode(' OR ', array_map(static function ($w) use ($col, $wpdb) {
        return "$col LIKE '%" . esc_sql($wpdb->esc_like($w)) . "%'";
    }, $words)) . ')';
};
$hosts = [];
foreach ($wpdb->get_col("SELECT post_content FROM {$wpdb->posts} WHERE post_status IN ('publish','draft','private','pending') AND post_type<>'revision'") as $c) {
    if (preg_match_all('~<(script|iframe|object|embed)\b[^>]*\bsrc=["\']?(?:https?:)?//([^/"\'\s>]+)~i', (string) $c, $m)) {
        foreach ($m[2] as $i => $h) {
            $k = strtolower($m[1][$i] . ' ' . $h);
            $hosts[$k] = ($hosts[$k] ?? 0) + 1;
        }
    }
}
$spam = ['viagra', 'cialis', 'casino', 'payday loan', 'porn', 'escort', 'betting', 'slot gacor', 'togel', 'replica watch'];
$out['checks'] = [
    'outside_scripts_and_frames_in_content' => $hosts,
    'content_with_spam_words' => (int) $one("SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type<>'revision' AND " . $like('post_content', $spam)),
    'content_with_hidden_programs' => (int) $one("SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type<>'revision' AND " . $like('post_content', ['eval(', 'base64_decode', 'fromCharCode', '<?php'])),
    'settings_with_programs' => $wpdb->get_col("SELECT option_name FROM {$wpdb->options} WHERE option_name NOT LIKE '%transient%' AND " . $like('option_value', ['eval(', 'base64_decode', 'fromCharCode', '<script']) . ' LIMIT 25'),
    'comments_by_state' => $rows("SELECT comment_approved, COUNT(*) n, MAX(comment_date_gmt) newest FROM {$wpdb->comments} GROUP BY comment_approved"),
    'accounts' => (int) $one("SELECT COUNT(*) FROM {$wpdb->users}"),
    'newest_account_made' => $one("SELECT MAX(user_registered) FROM {$wpdb->users}"),
    'site_address_is_its_own' => strpos((string) $one("SELECT option_value FROM {$wpdb->options} WHERE option_name='siteurl'"), $host) !== false,
    'anyone_can_register' => (string) $one("SELECT option_value FROM {$wpdb->options} WHERE option_name='users_can_register'"),
    'active_plugins' => array_values((array) maybe_unserialize($one("SELECT option_value FROM {$wpdb->options} WHERE option_name='active_plugins'"))),
    'scheduled_jobs' => array_values(array_unique(array_merge(...array_map(static function ($j) {
        return is_array($j) ? array_keys($j) : [];
    }, array_values((array) maybe_unserialize($one("SELECT option_value FROM {$wpdb->options} WHERE option_name='cron'"))))))),
    'defender_tables' => $rows("SELECT table_name t, table_rows n FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name LIKE '%defender%'"),
];
$out['urls'] = array_values(array_unique($out['urls']));
echo "\n===FFC-URLS===\n" . json_encode($out);
