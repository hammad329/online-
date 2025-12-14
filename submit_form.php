<?php
// PHP کے ذریعے فارم کا ڈیٹا پراسیس کریں گے

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // فارم فیلڈز کو محفوظ طریقے سے وصول کریں
    $name = strip_tags(trim($_POST["full_name"]));
    $country = strip_tags(trim($_POST["country"]));
    $whatsapp = strip_tags(trim($_POST["whatsapp_number"]));
    $course = strip_tags(trim($_POST["selected_course"]));
    $message = strip_tags(trim($_POST["extra_message"]));

    // 1. اہم: یہاں اپنا اصل ای میل ایڈریس لکھیں جہاں آپ کو نوٹیفکیشن چاہیے
    $recipient = "your_academy_email@example.com"; // <-- یہاں تبدیل کریں!

    $subject = "نور البُرہان اکیڈمی: نئی ٹرائل کلاس بکنگ";

    // ای میل باڈی تیار کریں
    $email_content = "نور البُرہان اکیڈمی کی ویب سائٹ سے نئی ٹرائل کلاس کی درخواست موصول ہوئی ہے۔\n\n";
    $email_content .= "طالب علم کا نام: $name\n";
    $email_content .= "ملک: $country\n";
    $email_content .= "واٹس ایپ نمبر: $whatsapp\n";
    $email_content .= "منتخب کورس: $course\n";
    $email_content .= "اضافی پیغام: \n$message\n";

    // ای میل ہیڈرز (Header) سیٹ کریں
    $email_headers = "From: Website Notification <no-reply@yourwebsite.com>";

    // ای میل بھیجیں! (یہ فنکشن صرف PHP Hosting Environment پر کام کرتا ہے)
    if (mail($recipient, $subject, $email_content, $email_headers)) {
        // کامیابی کی صورت میں
        header("Location: contact.html?success=1");
        exit;
    } else {
        // ناکامی کی صورت میں
        header("Location: contact.html?error=1");
        exit;
    }

} else {
    // اگر ریکوئسٹ POST نہیں ہے تو غلطی کا پیغام دیں
    http_response_code(403);
    echo "درخواست بھیجنے میں مسئلہ درپیش آیا ہے۔";
}
?>