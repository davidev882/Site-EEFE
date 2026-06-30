<?php
/**
 * EEFE — Endpoint de Login
 * POST /php/login.php
 * Body: { tipo, nome, email, senha, cargo? }
 */

require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Método não permitido.'], 405);
}

// Lê o body JSON
$body = json_decode(file_get_contents('php://input'), true);

$tipo  = sanitize($body['tipo']  ?? '');
$nome  = sanitize($body['nome']  ?? '');
$email = filter_var($body['email'] ?? '', FILTER_SANITIZE_EMAIL);
$senha = $body['senha'] ?? '';
$cargo = sanitize($body['cargo'] ?? '');

// Validações básicas
if (!in_array($tipo, ['aluno', 'servidor'], true)) {
    jsonResponse(['error' => 'Tipo de usuário inválido.'], 400);
}
if (empty($nome) || strlen($nome) < 3) {
    jsonResponse(['error' => 'Nome inválido ou muito curto.'], 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'E-mail inválido.'], 400);
}
if (strlen($senha) < 4) {
    jsonResponse(['error' => 'Senha muito curta (mínimo 4 caracteres).'], 400);
}

try {
    $db = getDb();

    // Busca usuário pelo e-mail e tipo
    $stmt = $db->prepare(
        "SELECT id, nome, email, senha_hash, tipo, cargo, ativo
         FROM usuarios
         WHERE email = :email AND tipo = :tipo
         LIMIT 1"
    );
    $stmt->execute([':email' => $email, ':tipo' => $tipo]);
    $user = $stmt->fetch();

    // --- MODO DEMONSTRAÇÃO ---
    // Se não houver banco configurado ou usuário não encontrado,
    // aceita qualquer credencial e cria sessão (remova em produção real):
    if (!$user) {
        $_SESSION['user'] = [
            'id'    => 0,
            'tipo'  => $tipo,
            'nome'  => $nome,
            'email' => $email,
            'cargo' => $cargo ?: ($tipo === 'servidor' ? 'Professor(a)' : null),
        ];
        jsonResponse([
            'success' => true,
            'demo'    => true,
            'user'    => $_SESSION['user'],
            'redirect'=> $tipo === 'aluno' ? '../dashboard-aluno.html' : '../dashboard-servidor.html',
        ]);
    }

    // Verifica senha e status
    if (!$user['ativo']) {
        jsonResponse(['error' => 'Conta inativa. Contate a secretaria.'], 403);
    }
    if (!password_verify($senha, $user['senha_hash'])) {
        jsonResponse(['error' => 'Senha incorreta.'], 401);
    }

    // Salva sessão
    $_SESSION['user'] = [
        'id'    => $user['id'],
        'tipo'  => $user['tipo'],
        'nome'  => $user['nome'],
        'email' => $user['email'],
        'cargo' => $user['cargo'],
    ];

    jsonResponse([
        'success'  => true,
        'user'     => $_SESSION['user'],
        'redirect' => $tipo === 'aluno' ? '../dashboard-aluno.html' : '../dashboard-servidor.html',
    ]);

} catch (PDOException $e) {
    // Fallback demo se banco não estiver configurado
    $_SESSION['user'] = [
        'id'    => 0,
        'tipo'  => $tipo,
        'nome'  => $nome,
        'email' => $email,
        'cargo' => $cargo,
    ];
    jsonResponse([
        'success'  => true,
        'demo'     => true,
        'user'     => $_SESSION['user'],
        'redirect' => $tipo === 'aluno' ? '../dashboard-aluno.html' : '../dashboard-servidor.html',
    ]);
}
