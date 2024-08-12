import nodemailer from "nodemailer";

const config = {
  host: "smtp.gmail.com",
  port: 587,
  auth: {
    user: "no-reply@mart.lat",
    pass: "xtiz tljx bgln uhgl",
  },
};

const transporterMailer = nodemailer.createTransport(config);
export { transporterMailer };
