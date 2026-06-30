<?php
/**
 * EEFE — Endpoint de Logout
 * POST /php/logout.php
 */

require_once __DIR__ . '/config.php';

$_SESSION = [];
if (ini_get('session.use_cookies')) {
    $p = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000,
        $p['path'], $p['domain'], $p['secure'], $p['httponly']);
}
session_destroy();

// Se for chamada AJAX
if (!empty($_SERVER['HTTP_X_REQUESTED_WITH'])) {
    jsonResponse(['success' => true, 'redirect' => '../index.html']);
}

// Redirect direto
header('Location: ../index.html');
exit;
