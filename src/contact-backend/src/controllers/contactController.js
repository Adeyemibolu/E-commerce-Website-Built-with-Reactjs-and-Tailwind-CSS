class ContactController {
  async createContact(req, res) {
    try {
      const { name, email, phone, subject, message } = req.body;

      // Create a new contact instance
      const newContact = new Contact({
        name,
        email,
        phone,
        subject,
        message,
      });

      // Save the contact to the database
      await newContact.save();

      // Respond with success message
      res.status(201).json({ message: 'Contact submitted successfully!' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error, please try again later.' });
    }
  }
}

export default new ContactController();