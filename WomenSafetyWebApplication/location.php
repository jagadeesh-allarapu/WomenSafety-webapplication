<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $name = htmlspecialchars($_POST['name']);
    $phone = htmlspecialchars($_POST['phone']);
    $email = htmlspecialchars($_POST['subject']);
    $message = htmlspecialchars($_POST['message']);

    // Server-side validation
    if (empty($name) || empty($phone) || empty($email) || empty($message)) {
        echo "<p style='color: red;'>All fields are required!</p>";
    } else {
        // Process the form data (e.g., save to database or send an email)
        $to = "vtu23783@veltech.edu.in"; // Change to your email address
        $subject = "Help Request from $name";
        $body = "Name: $name\nPhone: $phone\nEmail: $email\nMessage: $message";
        $headers = "From: $email";

        // Send email
        if (mail($to, $subject, $body, $headers)) {
            echo "<p style='color: green;'>Message sent successfully!</p>";
        } else {
            echo "<p style='color: red;'>Failed to send the message. Please try again.</p>";
        }
    }
}
?>
