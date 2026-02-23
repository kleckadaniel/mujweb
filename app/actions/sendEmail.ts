"use server";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function sendEmail(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { status: "error", message: "Vyplňte prosím všechna pole." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { status: "error", message: "Zadejte platnou e-mailovou adresu." };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Fallback: log to console in development
    console.log("--- New contact form submission ---");
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Message: ${message}`);
    console.log("----------------------------------");
    console.warn(
      "RESEND_API_KEY not set. Email was not sent. Set it in .env.local to enable sending."
    );
    return { status: "success" };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: "web@kleckadaniel.cz",
      to: "kleckadaniel@gmail.com",
      replyTo: email,
      subject: `Nová zpráva z webu od ${name}`,
      text: `Jméno: ${name}\nE-mail: ${email}\n\nZpráva:\n${message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #141414;">Nová zpráva z webu</h2>
          <p><strong>Jméno:</strong> ${name}</p>
          <p><strong>E-mail:</strong> <a href="mailto:${email}">${email}</a></p>
          <hr style="border: none; border-top: 1px solid #E2DFD9; margin: 24px 0;" />
          <p><strong>Zpráva:</strong></p>
          <p style="white-space: pre-wrap; color: #444;">${message}</p>
        </div>
      `,
    });

    return { status: "success" };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { status: "error" };
  }
}
