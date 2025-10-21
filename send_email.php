<?php
if($_SERVER["REQUEST_METHOD"]=="POST"){
    $name = htmlspecialchars($_POST["name"]);
    $email = htmlspecialchars($_POST["email"]);
    $message = htmlspecialchars($_POST["message"]);
    $to = "info@nuacid.vn";
    $subject = "Liên hệ từ website Nuacid";
    $body = "Họ tên: $name\nEmail: $email\nNội dung:\n$message";
    $headers = "From: $email";
    if(mail($to,$subject,$body,$headers)){
        echo "<script>alert('Cảm ơn bạn đã gửi thông tin!');window.location='index.html';</script>";
    }else{
        echo "<script>alert('Gửi thất bại, vui lòng thử lại.');window.location='index.html';</script>";
    }
}
?>