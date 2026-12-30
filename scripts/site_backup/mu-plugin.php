<?php
/**
 * Added to the restored copy only. The copy must not contact anyone: no mail,
 * no outside requests, no scheduled jobs. (The container has no route out
 * either; this makes those calls fail at once instead of timing out.)
 */
add_filter('pre_wp_mail', '__return_true', PHP_INT_MAX);
add_filter('pre_http_request', function () {
    return new WP_Error('ffc_offline', 'Restored copy is offline');
}, PHP_INT_MAX);
add_filter('show_admin_bar', '__return_false', PHP_INT_MAX);
