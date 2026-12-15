<?php
require dirname(__DIR__).'/app/bootstrap.php';require_admin();
if($_SERVER['REQUEST_METHOD']!=='POST'){http_response_code(405);exit;}
require_csrf();$current=(string)($_POST['current_password']??'');$username=clean_text($_POST['username']??'',80);$password=(string)($_POST['password']??'');
if(strlen($password)<20||!preg_match('/^[A-Za-z0-9_@#$%&*!?.+-]+$/',$password)||strlen($username)<6){$_SESSION['flash']='نام کاربری یا رمز جدید شرایط لازم را ندارد.';header('Location:index.php');exit;}
$st=db()->prepare('SELECT password_hash FROM admins WHERE id=?');$st->execute([$_SESSION['admin_id']]);$a=$st->fetch();
if(!$a||!password_verify($current,$a['password_hash'])){$_SESSION['flash']='رمز فعلی صحیح نیست.';header('Location:index.php');exit;}
try{db()->prepare('UPDATE admins SET username=?,password_hash=? WHERE id=?')->execute([$username,password_hash($password,PASSWORD_DEFAULT),$_SESSION['admin_id']]);$_SESSION['admin_username']=$username;$_SESSION['flash']='اطلاعات ورود با موفقیت تغییر کرد.';}catch(Throwable $e){$_SESSION['flash']='نام کاربری قابل استفاده نیست.';}
header('Location:index.php');exit;
