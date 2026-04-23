# Student Portal System

A simple web-based Student Portal system built with HTML, CSS, and JavaScript using localStorage for data storage.

## Features

- User registration with 9-digit student number and role selection (Admin, Teacher, Student)
- Login authentication using student number
- Role-based access control (RBAC)
- Dashboard with role-specific content
- Session management

## File Structure

- `index.html` - Login page
- `register.html` - Registration page
- `dashboard.html` - Dashboard page
- `style.css` - Stylesheet
- `script.js` - JavaScript logic

## How to Use

1. Open `register.html` in your browser to create user accounts with 9-digit student numbers.
2. Register multiple users with different roles for testing.
3. Open `index.html` to login with registered student number and password.
4. Upon successful login, you'll be redirected to the dashboard.
5. The dashboard shows different content based on your role.

## Testing

- **Registration**: Try registering with different roles. Test validation (empty fields, invalid student number format, short password, duplicate student number).
- **Login**: Test correct and incorrect student number/password combinations.
- **RBAC**: Login with different roles to see varying dashboard content.
- **Security**: Note that data is stored in localStorage and can be viewed/edited via browser dev tools.

## Troubleshooting

- **Page not loading**: Ensure all files are in the same directory.
- **Login not working**: Check browser console for errors. Make sure users are registered.
- **Dashboard redirecting to login**: Session might have expired. Login again.
- **Styles not applying**: Check if `style.css` is linked correctly.
- **JavaScript errors**: Open browser dev tools (F12) and check console for errors.

## Security Notes

This is a client-side only application with inherent security limitations:
- Data is stored in plain text in localStorage.
- No password encryption.
- Session can be manipulated via browser tools.
- Not suitable for production use.

## Browser Compatibility

Works in modern browsers that support localStorage and sessionStorage (IE8+).