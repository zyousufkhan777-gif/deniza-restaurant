const ContactModel = require("../models/contactModel");

const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Check required fields
    if (!name || !email || !subject || !message) {
      return res.json({
        success: false,
        message: "Missing Details!",
      });
    }

    // Create contact
    const contact = await ContactModel.create({
      name,
      email,
      subject,
      message,
    });

    return res.json({
      success: true,
      message: "Message Sent Successfully!",
      contact,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createContact,
};
