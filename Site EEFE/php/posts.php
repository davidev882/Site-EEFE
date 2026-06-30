<?php
/**
 * EEFE — API de Publicações (Posts)
 *
 * GET    /php/posts.php           → lista todas as publicações
 * GET    /php/posts.php?id=N      → busca publicação por ID
 * GET    /php/posts.php?cat=X     → filtra por categoria
 * POST   /php/posts.php           → cria publicação (servidor)
 * PUT    /php/posts.php           → edita publicação (servidor)
 * DELETE /php/posts.php?id=N      → remove publicação (servidor)
 */

require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

$method = $_SERVER['REQUEST_METHOD'];

// ── GET ─────────────────────────────────────────────────────────
if ($method === 'GET') {
    try {
        $db  = getDb();
        $id  = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
        $cat = sanitize($_GET['cat'] ?? '');
        $q   = sanitize($_GET['q']   ?? '');

        if ($id) {
            $stmt = $db->prepare("SELECT * FROM posts WHERE id = :id AND publicado = 1 LIMIT 1");
            $stmt->execute([':id' => $id]);
            $post = $stmt->fetch();
            if (!$post) jsonResponse(['error' => 'Publicação não encontrada.'], 404);
            jsonResponse($post);
        }

        $sql    = "SELECT * FROM posts WHERE publicado = 1";
        $params = [];

        if ($cat) {
            $sql .= " AND categoria = :cat";
            $params[':cat'] = $cat;
        }
        if ($q) {
            $sql .= " AND (titulo LIKE :q OR conteudo LIKE :q)";
            $params[':q'] = "%{$q}%";
        }

        $sql .= " ORDER BY criado_em DESC LIMIT 50";

        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        jsonResponse($stmt->fetchAll());

    } catch (PDOException $e) {
        jsonResponse(['error' => 'Erro ao buscar publicações.'], 500);
    }
}

// ── POST (criar) ─────────────────────────────────────────────────
if ($method === 'POST') {
    $user  = requireServidor();
    $body  = json_decode(file_get_contents('php://input'), true);

    $titulo    = sanitize($body['titulo']    ?? '');
    $conteudo  = sanitize($body['conteudo']  ?? '');
    $categoria = sanitize($body['categoria'] ?? '');
    $publicado = isset($body['publicado']) ? (int)(bool)$body['publicado'] : 1;

    $cats_validas = ['aviso', 'evento', 'noticia', 'comunicado', 'esporte'];

    if (strlen($titulo) < 5)                          jsonResponse(['error' => 'Título muito curto (mín. 5 car.).'],  400);
    if (strlen($conteudo) < 10)                        jsonResponse(['error' => 'Conteúdo muito curto.'],              400);
    if (!in_array($categoria, $cats_validas, true))   jsonResponse(['error' => 'Categoria inválida.'],                400);

    try {
        $db   = getDb();
        $stmt = $db->prepare(
            "INSERT INTO posts (titulo, conteudo, categoria, autor_id, autor_nome, publicado)
             VALUES (:titulo, :conteudo, :categoria, :autor_id, :autor_nome, :publicado)"
        );
        $stmt->execute([
            ':titulo'     => $titulo,
            ':conteudo'   => $conteudo,
            ':categoria'  => $categoria,
            ':autor_id'   => $user['id'],
            ':autor_nome' => $user['nome'],
            ':publicado'  => $publicado,
        ]);
        jsonResponse(['success' => true, 'id' => $db->lastInsertId()], 201);
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Erro ao criar publicação.'], 500);
    }
}

// ── PUT (editar) ──────────────────────────────────────────────────
if ($method === 'PUT') {
    $user = requireServidor();
    $body = json_decode(file_get_contents('php://input'), true);
    $id   = filter_var($body['id'] ?? 0, FILTER_VALIDATE_INT);

    if (!$id) jsonResponse(['error' => 'ID inválido.'], 400);

    $fields = [];
    $params = [':id' => $id];

    if (isset($body['titulo'])) {
        $fields[] = 'titulo = :titulo';
        $params[':titulo'] = sanitize($body['titulo']);
    }
    if (isset($body['conteudo'])) {
        $fields[] = 'conteudo = :conteudo';
        $params[':conteudo'] = sanitize($body['conteudo']);
    }
    if (isset($body['categoria'])) {
        $fields[] = 'categoria = :categoria';
        $params[':categoria'] = sanitize($body['categoria']);
    }
    if (isset($body['publicado'])) {
        $fields[] = 'publicado = :publicado';
        $params[':publicado'] = (int)(bool)$body['publicado'];
    }

    if (empty($fields)) jsonResponse(['error' => 'Nenhum campo para atualizar.'], 400);

    try {
        $db   = getDb();
        $sql  = "UPDATE posts SET " . implode(', ', $fields) . ", atualizado_em = NOW() WHERE id = :id";
        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        jsonResponse(['success' => true, 'updated' => $stmt->rowCount()]);
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Erro ao atualizar publicação.'], 500);
    }
}

// ── DELETE ────────────────────────────────────────────────────────
if ($method === 'DELETE') {
    requireServidor();
    $id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    if (!$id) jsonResponse(['error' => 'ID inválido.'], 400);

    try {
        $db   = getDb();
        $stmt = $db->prepare("DELETE FROM posts WHERE id = :id");
        $stmt->execute([':id' => $id]);
        jsonResponse(['success' => true, 'deleted' => $stmt->rowCount()]);
    } catch (PDOException $e) {
        jsonResponse(['error' => 'Erro ao excluir publicação.'], 500);
    }
}

jsonResponse(['error' => 'Método não suportado.'], 405);
