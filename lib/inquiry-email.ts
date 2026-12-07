export type InquiryEmail = { email: string };

/** A ready-to-send email asking for a free call or meeting, for when the online form can't send. */
export function projectEmail(data: InquiryEmail, recipient: string, service = "") {
  const subject = `Free meeting request${service ? ` — ${service}` : ""}`;
  const body = [
    "Hello TIEROP DIGITAL,", "", "I’d like to book a free call or meeting.",
    ...(service ? [`Service: ${service}`] : []), "", `My email: ${data.email}`,
  ].join("\n");
  return {
    mailto: `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
