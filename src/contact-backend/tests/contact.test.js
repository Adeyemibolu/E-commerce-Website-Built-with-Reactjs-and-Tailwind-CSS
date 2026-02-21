import request from 'supertest';
import app from '../src/index'; // Adjust the path if necessary
import mongoose from 'mongoose';
import Contact from '../src/models/Contact';

describe('Contact API', () => {
  beforeAll(async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/contact_test'; // Use a test database
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Contact.deleteMany({});
  });

  it('should create a new contact', async () => {
    const contactData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      subject: 'Test Subject',
      message: 'This is a test message.',
    };

    const response = await request(app)
      .post('/api/contact') // Adjust the endpoint if necessary
      .send(contactData)
      .expect(201);

    expect(response.body).toHaveProperty('_id');
    expect(response.body.name).toBe(contactData.name);
    expect(response.body.email).toBe(contactData.email);
    expect(response.body.phone).toBe(contactData.phone);
    expect(response.body.subject).toBe(contactData.subject);
    expect(response.body.message).toBe(contactData.message);
  });

  it('should return 400 if required fields are missing', async () => {
    const response = await request(app)
      .post('/api/contact')
      .send({}) // Sending empty data
      .expect(400);

    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toBe('Please fill all fields');
  });
});