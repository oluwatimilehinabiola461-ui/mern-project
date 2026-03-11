export const SEND_VERIFICATION_EMAIL = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Email</title>
</head>
<body style="background-color: white;">
    <div>
        <h1>Verify Your Email</h1>
        <p>You have successfully signed up to Node Class Website. This is your verification token</p>
        <p>This will expire in 1 day</p>
        <h2>Verification Token</h2>
        <p>{verificationToken}</p>
    </div>
</body>
</html>`;


export const SEND_SUCCESSFUL_VERIFICATION_EMAIL = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Email</title>
</head>
<body style="background-color: white;">
    <div>
        <h1>Email Verified Successfully</h1>
        <p>You have successfully verified your Email and you can start using our website</p>
        <p>This will expire in 1 day</p>
        <h2>Verification Token</h2>
        <p>{verificationToken}</p>
    </div>
</body>
</html>`;
