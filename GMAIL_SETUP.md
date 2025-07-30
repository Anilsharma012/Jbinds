# Gmail App Password Setup for msingh63908@gmail.com

## Step 1: Enable 2-Factor Authentication
1. Go to: https://myaccount.google.com/security
2. Login with msingh63908@gmail.com
3. Enable "2-Step Verification" if not already enabled

## Step 2: Create App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select app: "Mail"
3. Select device: "Other (custom name)" 
4. Enter name: "JB Industries Website"
5. Click "Generate"
6. Copy the 16-character password (like: abcd efgh ijkl mnop)

## Step 3: Update .env file
Replace the EMAIL_PASS in .env with the new App Password:
```
EMAIL_PASS=your-16-character-app-password-here
```

## Current Status
- Email User: msingh63908@gmail.com ✅
- Email Password: Needs App Password ❌
- Alternative SMTP: Working ✅
- Fallback Logging: Working ✅

## Test After Setup
1. Update .env file with App Password
2. Restart server
3. Click "Test Gmail" button
4. Check msingh63908@gmail.com inbox
