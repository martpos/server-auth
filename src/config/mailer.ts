import nodemailer from "nodemailer";

const config = {
  host: "smtp.gmail.com",
  port: 587,
  auth: {
    user: "jeffersonlopezmendoza343@gmail.com",
    pass: "icvy znjg tqaa imuc",
  },
};

const transporterMailer = nodemailer.createTransport(config);
export { transporterMailer };
