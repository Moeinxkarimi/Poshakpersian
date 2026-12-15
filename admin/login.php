<?php
declare(strict_types=1);
require dirname(__DIR__).'/app/bootstrap.php';
if(!empty($_SESSION['admin_id'])){header('Location: index.php');exit;}
$error='';
if($_SERVER['REQUEST_METHOD']==='POST'){
 require_csrf();$ip=$_SERVER['REMOTE_ADDR']??'unknown';$pdo=db();
 $pdo->prepare('DELETE FROM login_attempts WHERE attempted_at < (NOW() - INTERVAL 1 DAY)')->execute();
 $st=$pdo->prepare('SELECT COUNT(*) FROM login_attempts WHERE ip_address=? AND attempted_at > (NOW() - INTERVAL 15 MINUTE)');$st->execute([$ip]);
 if((int)$st->fetchColumn()>=8){$error='تلاش‌های ورود بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.';}
 else{$u=clean_text($_POST['username']??'',80);$p=(string)($_POST['password']??'');$st=$pdo->prepare('SELECT id,username,password_hash FROM admins WHERE username=? AND active=1');$st->execute([$u]);$a=$st->fetch();
  if($a&&password_verify($p,$a['password_hash'])){session_regenerate_id(true);$_SESSION['admin_id']=(int)$a['id'];$_SESSION['admin_username']=$a['username'];$pdo->prepare('DELETE FROM login_attempts WHERE ip_address=?')->execute([$ip]);header('Location: index.php');exit;}
  $pdo->prepare('INSERT INTO login_attempts(ip_address) VALUES(?)')->execute([$ip]);$error='نام کاربری یا رمز عبور اشتباه است.';
 }
}
$csrf=htmlspecialchars(csrf_token(),ENT_QUOTES,'UTF-8');
?><!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ورود مدیریت | پارسی مزون</title><link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700&display=swap" rel="stylesheet"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f5f2;font-family:Vazirmatn,Tahoma}.box{width:min(420px,92vw);background:white;padding:30px;border:1px solid #e8e4de;border-radius:18px}input,button{width:100%;padding:13px;margin:8px 0;border:1px solid #ddd;border-radius:9px;font:inherit}button{background:#ed1844;color:white;border:0;cursor:pointer}.err{color:#c21b40}</style><div class="box"><h1>ورود مدیر پارسی مزون</h1><?php if($error):?><p class="err"><?=htmlspecialchars($error,ENT_QUOTES,'UTF-8')?></p><?php endif;?><form method="post"><input type="hidden" name="csrf" value="<?=$csrf?>"><input name="username" required autocomplete="username" placeholder="نام کاربری"><input name="password" type="password" required autocomplete="current-password" placeholder="رمز عبور"><button>ورود به پنل</button></form></div></html>
