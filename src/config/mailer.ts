import nodemailer from "nodemailer";

const config = {
  host: "smtp.gmail.com",
  port: 587,
  auth: {
    user: "mart.02.03.2003@gmail.com",
    pass: "xtiz tljx bgln uhgl",
  },
};

const transporterMailer = nodemailer.createTransport(config);
export { transporterMailer };
