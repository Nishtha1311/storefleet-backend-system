// Import the necessary modules here
import nodemailer from "nodemailer";

export const sendWelcomeEmail = async (user) => {
  // Write your code here
  try{

    //Create transporter using your SMTP credentials
    const transporter=nodemailer.createTransport({
      service:process.env.SMPT_SERVICE,
      auth:{
        user:process.env.STORFLEET_SMPT_MAIL,
        pass:process.env.STORFLEET_SMPT_MAIL_PASSWORD,
      }
    });

    const mailOptions={
      from:`"StoreFleet"<${process.env.STORFLEET_SMTP_MAIL}>`,
      to:user.email,
      subject:"Welcome to StoreFleet!",
      html:`
      <h2>Hello ${user.name || "User"},</h2>
        <p>Welcome to <b>StoreFleet</b>! </p>
        <p>We’re thrilled to have you on board.</p>
        <p>Best regards,<br>StoreFleet Team</p>
        <img src="https://files.codingninjas.in/logo1-32230.png"/>
        `

    }

    await transporter.sendMail(mailOptions);
    console.log("Welcome email sent to:",user.email);

  }catch(err){
    console.log("Error sending mail:",err);
  }
};
