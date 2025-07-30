import mongoose from 'mongoose';

const emailQueueSchema = new mongoose.Schema({
  recipient: {
    type: String,
    required: true,
    default: 'msingh63908@gmail.com'
  },
  subject: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['quote', 'contact', 'test'],
    required: true
  },
  formData: {
    companyName: String,
    contactPerson: String,
    email: String,
    phone: String,
    message: String,
    firstName: String,
    lastName: String,
    subject: String
  },
  htmlContent: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'delivered', 'failed'],
    default: 'pending'
  },
  attemptedMethods: [{
    method: String,
    timestamp: Date,
    result: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'high'
  }
});

const EmailQueue = mongoose.model('EmailQueue', emailQueueSchema);

export default EmailQueue;
