<?php
declare(strict_types=1);
require __DIR__.'/app/bootstrap.php';
$method=$_SERVER['REQUEST_METHOD']; $action=$_GET['action']??'';
if($method==='GET' && $action==='csrf') json_out(['ok'=>true,'csrf'=>csrf_token()]);
if($method==='GET' && $action==='products'){
 $q=clean_text($_GET['q']??'',100);$cat=clean_text($_GET['category']??'',100);
 $sql="SELECT id,name,slug,category,description,price,original_price,image,stock,active FROM products WHERE active=1";$args=[];
 if($q!==''){$sql.=" AND (name LIKE ? OR description LIKE ?)";$args[]="%$q%";$args[]="%$q%";}
 if($cat!==''&&$cat!=='همه محصولات'){$sql.=" AND category=?";$args[]=$cat;}
 $sql.=" ORDER BY sort_order ASC,id DESC";$st=db()->prepare($sql);$st->execute($args);json_out(['ok'=>true,'products'=>$st->fetchAll()]);
}
if($method==='GET' && $action==='account'){
 if(empty($_SESSION['customer_id'])) json_out(['ok'=>true,'user'=>null,'orders'=>[]]);
 $st=db()->prepare('SELECT id,name,phone FROM customers WHERE id=? AND active=1');$st->execute([$_SESSION['customer_id']]);$u=$st->fetch();
 if(!$u){unset($_SESSION['customer_id']);json_out(['ok'=>true,'user'=>null,'orders'=>[]]);}
 $st=db()->prepare('SELECT id,total,status,created_at,(SELECT COALESCE(SUM(quantity),0) FROM order_items WHERE order_id=orders.id) AS items_count FROM orders WHERE customer_id=? ORDER BY id DESC LIMIT 30');$st->execute([$u['id']]);
 json_out(['ok'=>true,'user'=>['name'=>$u['name'],'phone'=>$u['phone']],'orders'=>$st->fetchAll()]);
}
if($method==='POST'){
 require_csrf();$data=json_decode(file_get_contents('php://input'),true)??[];
 if($action==='register'||$action==='login'){
  $phone=preg_replace('/[^0-9+]/','',(string)($data['phone']??''));$pass=(string)($data['password']??'');
  if(strlen($phone)<10||strlen($pass)<8||strlen($pass)>200)json_out(['ok'=>false,'error'=>'شماره تماس یا رمز عبور معتبر نیست.'],422);
  if($action==='register'){
   $name=clean_text($data['name']??'',120);if($name==='')json_out(['ok'=>false,'error'=>'نام الزامی است.'],422);
   try{$st=db()->prepare('INSERT INTO customers(name,phone,password_hash) VALUES(?,?,?)');$st->execute([$name,$phone,password_hash($pass,PASSWORD_DEFAULT)]);}catch(PDOException $e){json_out(['ok'=>false,'error'=>'این شماره قبلاً ثبت شده یا اطلاعات نامعتبر است.'],409);}
   $id=(int)db()->lastInsertId();
  }else{
   $st=db()->prepare('SELECT id,name,phone,password_hash FROM customers WHERE phone=? AND active=1');$st->execute([$phone]);$u=$st->fetch();
   if(!$u||!password_verify($pass,$u['password_hash']))json_out(['ok'=>false,'error'=>'اطلاعات ورود صحیح نیست.'],401);
   $id=(int)$u['id'];$name=$u['name'];
  }
  session_regenerate_id(true);$_SESSION['customer_id']=$id;json_out(['ok'=>true,'user'=>['name'=>$name,'phone'=>$phone]]);
 }
 if($action==='logout'){unset($_SESSION['customer_id']);session_regenerate_id(true);json_out(['ok'=>true]);}
 if($action==='order'){
  if(empty($_SESSION['customer_id']))json_out(['ok'=>false,'error'=>'برای ثبت سفارش وارد حساب شوید.'],401);
  $items=$data['items']??[];$name=clean_text($data['name']??'',120);$phone=clean_text($data['phone']??'',30);
  $city=clean_text($data['city']??'',120);$address=clean_text($data['address']??'',1000);$postal=preg_replace('/[^0-9]/','',(string)($data['postal_code']??''));
  if(!$name||strlen($phone)<10||!$city||!$address||strlen($postal)!==10||!is_array($items)||count($items)<1||count($items)>50)json_out(['ok'=>false,'error'=>'اطلاعات سفارش کامل نیست.'],422);
  $pdo=db();$pdo->beginTransaction();
  try{
   $total=0;$valid=[];
   foreach($items as $item){$id=(int)($item['id']??0);$qty=max(1,min(20,(int)($item['qty']??1)));$st=$pdo->prepare('SELECT id,name,price,stock FROM products WHERE id=? AND active=1 FOR UPDATE');$st->execute([$id]);$p=$st->fetch();
    if(!$p||(int)$p['stock']<$qty)throw new RuntimeException('موجودی یکی از محصولات کافی نیست.');$total+=(int)$p['price']*$qty;$valid[]=[$p,$qty];}
   $shipping=$total>=2500000?0:59000;$st=$pdo->prepare('INSERT INTO orders(customer_id,customer_name,phone,city,address,postal_code,subtotal,shipping,total,status) VALUES(?,?,?,?,?,?,?,?,?,?)');
   $st->execute([$_SESSION['customer_id'],$name,$phone,$city,$address,$postal,$total,$shipping,$total+$shipping,'pending']);$oid=(int)$pdo->lastInsertId();
   foreach($valid as [$p,$qty]){$pdo->prepare('INSERT INTO order_items(order_id,product_id,product_name,unit_price,quantity) VALUES(?,?,?,?,?)')->execute([$oid,$p['id'],$p['name'],$p['price'],$qty]);$pdo->prepare('UPDATE products SET stock=stock-? WHERE id=?')->execute([$qty,$p['id']]);}
   $pdo->commit();json_out(['ok'=>true,'order_id'=>$oid,'total'=>$total+$shipping]);
  }catch(Throwable $e){$pdo->rollBack();json_out(['ok'=>false,'error'=>$e instanceof RuntimeException?$e->getMessage():'ثبت سفارش انجام نشد.'],422);}
 }
}
json_out(['ok'=>false,'error'=>'مسیر درخواست پیدا نشد.'],404);
