// const nodemailer = require('nodemailer');

// class EmailService {
//   constructor() {
//     this.transporter = nodemailer.createTransport({
//       service: process.env.EMAIL_SERVICE || 'gmail',
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//       }
//     });
//   }

//   async sendEmail(to, subject, html, text = null) {
//     try {
//       const mailOptions = {
//         from: `"Food Delivery App" <${process.env.EMAIL_USER}>`,
//         to,
//         subject,
//         html,
//         text: text || this.htmlToText(html)
//       };

//       const result = await this.transporter.sendMail(mailOptions);
//       console.log('✅ Email sent successfully:', result.messageId);
//       return { success: true, messageId: result.messageId };
//     } catch (error) {
//       console.error('❌ Email sending failed:', error);
//       throw new Error(`Failed to send email: ${error.message}`);
//     }
//   }

//   htmlToText(html) {
//     return html
//       .replace(/<[^>]*>/g, '')
//       .replace(/\s+/g, ' ')
//       .trim();
//   }

//   // Template generators
//   generateWelcomeTemplate(name) {
//     return `
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <meta charset="utf-8">
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: #f97316; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
//             .content { padding: 30px; background: #f8f9fa; border-radius: 0 0 10px 10px; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//             .button { display: inline-block; padding: 12px 24px; background: #f97316; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>🎉 Welcome to Food Delivery App!</h1>
//             </div>
//             <div class="content">
//               <h2>Hello ${name},</h2>
//               <p>Thank you for joining Food Delivery App! We're excited to have you on board.</p>
//               <p>Now you can:</p>
//               <ul>
//                 <li>Browse restaurants near you</li>
//                 <li>Order your favorite foods</li>
//                 <li>Track orders in real-time</li>
//                 <li>Get exclusive offers and discounts</li>
//               </ul>
//               <div style="text-align: center;">
//                 <a href="${'http://localhost:5173'}" class="button">Start Ordering</a>
//               </div>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} Food Delivery App. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//       </html>
//     `;
//   }

//   generateVerificationTemplate(name, token) {
//     const verificationUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify-email?token=${token}`;
    
//     return `
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <meta charset="utf-8">
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: #3b82f6; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
//             .content { padding: 30px; background: #f8f9fa; border-radius: 0 0 10px 10px; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//             .button { display: inline-block; padding: 12px 24px; background: #3b82f6; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>📧 Verify Your Email</h1>
//             </div>
//             <div class="content">
//               <h2>Hello ${name},</h2>
//               <p>Thank you for registering with Food Delivery App! Please verify your email address to complete your registration.</p>
              
//               <div style="text-align: center;">
//                 <a href="${verificationUrl}" class="button">Verify Email Address</a>
//               </div>
              
//               <p>Or copy and paste this link in your browser:</p>
//               <p style="word-break: break-all; background: #f1f5f9; padding: 10px; border-radius: 5px;">${verificationUrl}</p>
              
//               <p>This link will expire in 24 hours.</p>
//               <p>If you didn't create an account, please ignore this email.</p>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} Food Delivery App. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//       </html>
//     `;
//   }

//   generatePasswordResetTemplate(name, resetToken) {
//     const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`;

//     return `
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <meta charset="utf-8">
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: #dc3545; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
//             .content { padding: 30px; background: #f8f9fa; border-radius: 0 0 10px 10px; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//             .button { display: inline-block; padding: 12px 24px; background: #dc3545; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>🔒 Password Reset</h1>
//             </div>
//             <div class="content">
//               <h2>Hello ${name},</h2>
//               <p>You requested to reset your password. Click the button below to create a new password:</p>
              
//               <div style="text-align: center;">
//                 <a href="${resetUrl}" class="button">Reset Password</a>
//               </div>
              
//               <p>Or copy and paste this link in your browser:</p>
//               <p style="word-break: break-all; background: #f1f5f9; padding: 10px; border-radius: 5px;">${resetUrl}</p>
              
//               <p>This link will expire in 1 hour.</p>
//               <p>If you didn't request this reset, please ignore this email.</p>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} Food Delivery App. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//       </html>
//     `;
//   }

//   generateOrderConfirmationTemplate(order, user) {
//     const itemsList = order.items.map(item => 
//       `<tr>
//         <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.quantity}x ${item.food?.name || item.name}</td>
//         <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${item.price}</td>
//       </tr>`
//     ).join('');

//     return `
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <meta charset="utf-8">
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: #10b981; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
//             .content { padding: 30px; background: #f8f9fa; border-radius: 0 0 10px 10px; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//             .order-details { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
//             table { width: 100%; border-collapse: collapse; }
//             .total { font-weight: bold; font-size: 18px; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>✅ Order Confirmed!</h1>
//               <p>Order #${order.orderNumber}</p>
//             </div>
//             <div class="content">
//               <h2>Hello ${user.name},</h2>
//               <p>Your order has been confirmed and is being prepared.</p>
              
//               <div class="order-details">
//                 <h3>Order Summary</h3>
//                 <table>
//                   ${itemsList}
//                   <tr class="total">
//                     <td style="padding: 8px; border-bottom: 1px solid #ddd;">Total Amount</td>
//                     <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${order.totalAmount}</td>
//                   </tr>
//                 </table>
                
//                 <p><strong>Restaurant:</strong> ${order.restaurant?.name || 'Restaurant'}</p>
//                 <p><strong>Delivery Address:</strong> ${this.formatAddress(order.deliveryAddress)}</p>
//                 <p><strong>Estimated Delivery:</strong> ${this.formatDeliveryTime(order.estimatedDelivery)}</p>
//               </div>
              
//               <p>You can track your order in the app.</p>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} Food Delivery App. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//       </html>
//     `;
//   }

//   generateOrderStatusTemplate(order, user, status) {
//     const statusIcons = {
//       'preparing': '👨‍🍳',
//       'on_the_way': '🚗',
//       'delivered': '✅',
//       'cancelled': '❌'
//     };

//     const statusText = {
//       'preparing': 'Being Prepared',
//       'on_the_way': 'On the Way',
//       'delivered': 'Delivered',
//       'cancelled': 'Cancelled'
//     };

//     return `
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <meta charset="utf-8">
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: #3b82f6; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
//             .content { padding: 30px; background: #f8f9fa; border-radius: 0 0 10px 10px; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//             .status { text-align: center; font-size: 24px; margin: 20px 0; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>Order Update</h1>
//               <p>Order #${order.orderNumber}</p>
//             </div>
//             <div class="content">
//               <h2>Hello ${user.name},</h2>
              
//               <div class="status">
//                 ${statusIcons[status] || '📦'} 
//                 <strong>Status: ${statusText[status] || status}</strong>
//               </div>
              
//               <p>Your order from <strong>${order.restaurant?.name || 'Restaurant'}</strong> is now ${(statusText[status] || status).toLowerCase()}.</p>
              
//               ${status === 'on_the_way' ? '<p>Your food is on the way! Get ready to enjoy your meal.</p>' : ''}
//               ${status === 'delivered' ? '<p>We hope you enjoy your food! Thank you for ordering with us.</p>' : ''}
              
//               <p>Total: <strong>₹${order.totalAmount}</strong></p>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} Food Delivery App. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//       </html>
//     `;
//   }

//   // Helper methods
//   formatAddress(address) {
//     if (!address) return 'Not specified';
//     if (typeof address === 'string') return address;
    
//     const parts = [address.street, address.landmark, address.city, address.state, address.pincode]
//       .filter(part => part && part.trim());
//     return parts.join(', ') || 'Address not specified';
//   }

//   formatDeliveryTime(estimatedDelivery) {
//     if (!estimatedDelivery) return 'Soon';
//     try {
//       const deliveryTime = new Date(estimatedDelivery);
//       return deliveryTime.toLocaleString('en-IN', {
//         hour: '2-digit',
//         minute: '2-digit',
//         weekday: 'short',
//         day: 'numeric',
//         month: 'short'
//       });
//     } catch (error) {
//       return 'Soon';
//     }
//   }

//   // Specific email methods
//   async sendWelcomeEmail(user) {
//     const html = this.generateWelcomeTemplate(user.name);
//     return this.sendEmail(user.email, 'Welcome to Food Delivery App!', html);
//   }

//   async sendVerificationEmail(email, name, token) {
//     const html = this.generateVerificationTemplate(name, token);
//     return this.sendEmail(email, 'Verify Your Email - Food Delivery App', html);
//   }

//   async sendPasswordResetEmail(email, name, resetToken) {
//     const html = this.generatePasswordResetTemplate(name, resetToken);
//     return this.sendEmail(email, 'Password Reset Request - Food Delivery App', html);
//   }

//   async sendOrderConfirmation(order, user) {
//     const html = this.generateOrderConfirmationTemplate(order, user);
//     return this.sendEmail(user.email, `Order Confirmed - #${order.orderNumber}`, html);
//   }

//   async sendOrderStatusUpdate(order, user, status) {
//     const html = this.generateOrderStatusTemplate(order, user, status);
//     return this.sendEmail(user.email, `Order Update - #${order.orderNumber}`, html);
//   }

//   // Test email service
//   async testEmailService() {
//     try {
//       await this.transporter.verify();
//       console.log('✅ Email service is configured correctly');
//       return { success: true, message: 'Email service is ready' };
//     } catch (error) {
//       console.error('❌ Email service configuration error:', error);
//       return { success: false, error: error.message };
//     }
//   }
// }

// module.exports = new EmailService();