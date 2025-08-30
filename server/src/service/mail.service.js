import nodemailer from "nodemailer";
import { ENV } from "../config/env.js";

class MailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            secure: false,
            auth: {
                user: ENV.MAIL_USER,
                pass: ENV.MAIL_PASSWORD,
            },
        });
    }

    async sendActivationLink(to, link) {
        await this.transporter.sendMail({
            from: ENV.MAIL_USER,
            to,
            subject: `Активация аккаунта на ${ENV.API_URL}`,
            text: "",
            html:
                `
                <div>
                    <h1>Для активации перейдите по ссылке</h1>
                    <a href="${link}">${link}</a>
                </div>
                `
        })
    }
};

export const mailService = new MailService();