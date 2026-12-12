import nodemailer from "nodemailer";
import { NODEMAIL_GMAIL, NODEMAIL_PASSWORD } from "./env.js";

const gmail = NODEMAIL_GMAIL
const password = NODEMAIL_PASSWORD

const nodeMailer = nodemailer.createTransport({
    port: 465,
    host : "smtp.gmail.com",
    service: "gmail",
    auth:{
        user: gmail,
        pass: password
    }
})


export default nodeMailer