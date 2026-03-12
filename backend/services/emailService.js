const nodemailer = require('nodemailer');

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password'
  }
});

// Send order confirmation
exports.sendOrderConfirmation = async (supermarketEmail, orderId, totalAmount) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'farm2market@gmail.com',
      to: supermarketEmail,
      subject: `Order Confirmation - ${orderId}`,
      html: `
        <h2>Order Confirmed!</h2>
        <p>Your order has been successfully placed.</p>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Total Amount:</strong> ₹${totalAmount}</p>
        <p><strong>Status:</strong> Confirmed</p>
        <p>You will receive delivery updates soon.</p>
        <p>Thank you for using Farm2Market!</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Order confirmation sent to ${supermarketEmail}`);
  } catch (error) {
    console.error('Email send error:', error);
  }
};

// Send order delivery notification
exports.sendDeliveryNotification = async (supermarketEmail, orderId) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'farm2market@gmail.com',
      to: supermarketEmail,
      subject: `Order Delivered - ${orderId}`,
      html: `
        <h2>Your Order Has Been Delivered! 🎉</h2>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p>Thank you for shopping with Farm2Market!</p>
        <p>If you have any issues, please contact us.</p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email send error:', error);
  }
};

// Send farmer payment notification
exports.sendPaymentNotification = async (farmerEmail, amount, orderCount) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'farm2market@gmail.com',
      to: farmerEmail,
      subject: 'New Orders Received',
      html: `
        <h2>Good News! You Have New Orders 🌾</h2>
        <p><strong>Number of Orders:</strong> ${orderCount}</p>
        <p><strong>Total Value:</strong> ₹${amount}</p>
        <p>Log into your dashboard to view and manage orders.</p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email send error:', error);
  }
};

// Send welcome email
exports.sendWelcomeEmail = async (userEmail, userName, role) => {
  try {
    const roleText = role === 'farmer' ? 'Farmer' : 'Supermarket';
    const mailOptions = {
      from: process.env.EMAIL_USER || 'farm2market@gmail.com',
      to: userEmail,
      subject: 'Welcome to Farm2Market!',
      html: `
        <h2>Welcome to Farm2Market, ${userName}! 🌾</h2>
        <p>You have successfully created your ${roleText} account.</p>
        <p>${role === 'farmer' 
          ? 'Start adding your products and connect with supermarkets.' 
          : 'Browse fresh products from local farmers and place orders.'}</p>
        <p>Happy selling/shopping!</p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email send error:', error);
  }
};

// Send password reset
exports.sendPasswordReset = async (userEmail, resetLink) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'farm2market@gmail.com',
      to: userEmail,
      subject: 'Reset Your Farm2Market Password',
      html: `
        <h2>Password Reset Request</h2>
        <p>Click the link below to reset your password:</p>
        <a href="${resetLink}">Reset Password</a>
        <p>This link expires in 1 hour.</p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email send error:', error);
  }
};
