<?php
// EEFE — Configuração do Banco de Dados
// Ajuste as variáveis abaixo conforme seu ambiente de hospedagem

define('DB_HOST', 'localhost');
define('DB_NAME', 'eefe_portal');
define('DB_USER', 'root');         // altere para seu usuário MySQL
define('DB_PASS', '');             // altere para sua senha MySQL
define('DB_CHARSET', 'utf8mb4');

define('BASE_URL', 'http://localhost/Site%20EEFE/');
define('SITE_NAME', 'E.E. Frei Eustáquio');

// Configuração de sessão
ini_set('session.cookie_httponly', 1);
ini_set('session.use_only_cookies', 1);
session_start();

// Conexão PDO
function getDb(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Erro de conexão com o banco de dados.']);
            exit;
        }
    }
    return $pdo;
}

// Helper: resposta JSON
function jsonResponse(mixed $data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// Helper: verificar autenticação
function requireAuth(): array {
    if (!isset($_SESSION['user'])) {
        jsonResponse(['error' => 'Não autenticado. Faça login.'], 401);
    }
    return $_SESSION['user'];
}

// Helper: verificar se é servidor
function requireServidor(): array {
    $user = requireAuth();
    if ($user['tipo'] !== 'servidor') {
        jsonResponse(['error' => 'Acesso negado. Apenas servidores.'], 403);
    }
    return $user;
}

// Sanitização básica
function sanitize(string $str): string {
    return htmlspecialchars(strip_tags(trim($str)), ENT_QUOTES, 'UTF-8');
}
