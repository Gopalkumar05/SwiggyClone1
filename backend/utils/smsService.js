// const nodemailer = require('nodemailer');

// class SMSService {
//   constructor() {
//     this.transporter = nodemailer.createTransport({
//       service: process.env.EMAIL_SERVICE || 'gmail',
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//       }
//     });
    
//     // Carrier email-to-SMS gateways
//     this.carrierGateways = {
//       'airtel': 'airtelmail.com',
//       'jio': 'jiomail.com',
//       'vi': 'vimail.com',
//       'bsnl': 'bsnl.in',
//       'mtnl': 'mtnl.net.in',
//       'default': 'txt.att.net' // US carrier as fallback
//     };
//   }

//   /**
//    * Send SMS via email-to-SMS gateway
//    */
//   async sendSMS(phoneNumber, message) {
//     try {
//       const carrierEmail = this.getCarrierEmail(phoneNumber);
      
//       const mailOptions = {
//         from: `"Food Delivery App" <${process.env.EMAIL_USER}>`,
//         to: carrierEmail,
//         subject: '', // SMS doesn't need subject
//         text: message,
//         html: `<p>${message}</p>`
//       };

//       const result = await this.transporter.sendMail(mailOptions);
//       console.log('✅ SMS sent via email:', result.messageId);
//       return { 
//         success: true, 
//         messageId: result.messageId,
//         carrier: this.detectCarrier(phoneNumber),
//         simulated: false
//       };
//     } catch (error) {
//       console.error('❌ SMS sending failed:', error);
//       // Fallback to simulated SMS
//       console.log('📱 SMS (Simulated):', { to: phoneNumber, message });
//       return { 
//         success: true, 
//         simulated: true, 
//         message: 'SMS sent (simulated)' 
//       };
//     }
//   }

//   /**
//    * Detect Indian carrier from phone number
//    */
//   detectCarrier(phoneNumber) {
//     const digits = phoneNumber.replace(/\D/g, '');
    
//     if (digits.length < 10) return 'unknown';
    
//     // Indian carrier prefixes (simplified)
//     const prefixes = {
//       'airtel': ['9', '8', '7'],
//       'jio': ['7', '8', '9'],
//       'vi': ['9', '8'],
//       'bsnl': ['7', '8', '9']
//     };
    
//     // Simple detection based on first digit
//     const firstDigit = digits.charAt(0);
//     if (['9', '8', '7'].includes(firstDigit)) {
//       return 'airtel'; // Default to Airtel for demo
//     }
    
//     return 'default';
//   }

//   /**
//    * Get carrier email gateway
//    */
//   getCarrierEmail(phoneNumber) {
//     const carrier = this.detectCarrier(phoneNumber);
//     const digits = phoneNumber.replace(/\D/g, '');
    
//     // Use last 10 digits for Indian numbers
//     const phoneDigits = digits.slice(-10);
//     const gateway = this.carrierGateways[carrier] || this.carrierGateways.default;
    
//     return `${phoneDigits}@${gateway}`;
//   }

//   /**
//    * Send order confirmation SMS
//    */
//   async sendOrderConfirmation(order, user) {
//     const message = `Hi ${user.name}, your order #${order.orderNumber} has been confirmed. Total: ₹${order.totalAmount}. Track: ${process.env.CLIENT_URL || 'http://localhost:5173'}/orders/${order._id}`;
    
//     return this.sendSMS(user.phone, message);
//   }

//   /**
//    * Send order status update SMS
//    */
//   async sendOrderStatusUpdate(order, user, status) {
//     const statusMessages = {
//       'preparing': 'is being prepared',
//       'on_the_way': 'is out for delivery',
//       'delivered': 'has been delivered',
//       'cancelled': 'has been cancelled'
//     };

//     const statusText = statusMessages[status] || `is ${status}`;
//     const message = `Order #${order.orderNumber} ${statusText}. Total: ₹${order.totalAmount}. ${status === 'on_the_way' ? 'Your food will arrive soon!' : ''}`;
    
//     return this.sendSMS(user.phone, message);
//   }

//   /**
//    * Send OTP verification SMS
//    */
//   async sendOTP(user, otp) {
//     const message = `Your Food Delivery App verification code is ${otp}. This code will expire in 10 minutes.`;
    
//     return this.sendSMS(user.phone, message);
//   }

//   /**
//    * Send delivery assignment SMS
//    */
//   async sendDeliveryAssignment(deliveryAgent, order) {
//     const message = `New delivery! Order #${order.orderNumber} from ${order.restaurant.name}. Customer: ${order.user?.name}. Amount: ₹${order.totalAmount}`;
    
//     return this.sendSMS(deliveryAgent.phone, message);
//   }

//   /**
//    * Send restaurant order alert
//    */
//   async sendRestaurantOrderAlert(restaurant, order) {
//     const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
//     const message = `New order #${order.orderNumber}! ${itemCount} items, Total: ₹${order.totalAmount}. Please check dashboard.`;
    
//     return this.sendSMS(restaurant.contactPhone, message);
//   }

//   /**
//    * Test SMS service
//    */
//   async testSMSService(phoneNumber = '9876543210') {
//     const testMessage = 'Test SMS from Food Delivery App service.';
    
//     try {
//       const result = await this.sendSMS(phoneNumber, testMessage);
//       return {
//         success: true,
//         message: 'SMS service test completed',
//         result
//       };
//     } catch (error) {
//       return {
//         success: false,
//         error: error.message
//       };
//     }
//   }

//   /**
//    * Get service status
//    */
//   getStatus() {
//     return {
//       enabled: true,
//       provider: 'email-to-sms',
//       carrierGateways: Object.keys(this.carrierGateways)
//     };
//   }
// }

// // Create and export instance
// const smsService = new SMSService();
// module.exports = smsService;