<?php
declare(strict_types=1);
require_once dirname(__DIR__).'/config.php';
if (session_status() !== PHP_SESSION_ACTIVE) {
  $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
  session_set_cookie_params(['lifetime'=>0,'path'=>'/','secure'=>$secure,'httponly'=>true,'samesite'=>'Lax']);
  session_start();
}
ini_set('display_errors', APP_DEBUG ? '1' : '0');
error_reporting(E_ALL);
function db(): PDO {
 static $pdo=null;
 if ($pdo instanceof PDO) return $pdo;
 try {
  $pdo=new PDO('mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset='.DB_CHARSET,DB_USER,DB_PASS,[
   PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,
   PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,
   PDO::ATTR_EMULATE_PREPARES=>false
  ]);
  return $pdo;
 } catch (Throwable $e) {
  error_log('Database connection failed: '.$e->getMessage());
  http_response_code(503); exit('سرویس موقتاً در دسترس نیست.');
 }
}
function json_out(array $data,int $status=200): never {
 http_response_code($status); header('Content-Type: application/json; charset=utf-8');
 header('Cache-Control: no-store'); echo json_encode($data,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES); exit;
}
function csrf_token(): string { if(empty($_SESSION['csrf'])) $_SESSION['csrf']=bin2hex(random_bytes(32)); return $_SESSION['csrf']; }
function require_csrf(): void {
 $v=$_SERVER['HTTP_X_CSRF_TOKEN']??($_POST['csrf']??'');
 if(!is_string($v)||!hash_equals(csrf_token(),$v)) json_out(['ok'=>false,'error'=>'درخواست نامعتبر است.'],419);
}
function require_admin(): void { if(empty($_SESSION['admin_id'])) json_out(['ok'=>false,'error'=>'ابتدا وارد پنل مدیریت شوید.'],401); }
function clean_text(mixed $v,int $max=255): string { return mb_substr(trim((string)$v),0,$max,'UTF-8'); }
