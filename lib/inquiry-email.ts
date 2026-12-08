export type InquiryEmail = { email: string; name?: string; need?: string; budget?: string; idea?: string };

/** A ready-to-send email (free call request or project idea), for when the online form can't send. */
export function projectEmail(data: InquiryEmail, recipient: string, service = "") {
  const isIdea = !!data.idea;
  const topic = data.need || service;
  const subject = isIdea ? `Project idea${topic ? `: ${topic}` : ""}` : `Free meeting request${service ? `: ${service}` : ""}`;
  const body = isIdea
    ? ["Hello TIEROP DIGITAL,", "", "I’d like to share a project idea.", "", ...(data.name ? [`Name: ${data.name}`] : []), `Email: ${data.email}`, ...(topic ? [`I need: ${topic}`] : []), ...(data.budget ? [`Budget: ${data.budget}`] : []), "", "My idea:", data.idea ?? ""].join("\n")
    : ["Hello TIEROP DIGITAL,", "", "I’d like to book a free call or meeting.", ...(service ? [`Service: ${service}`] : []), "", `My email: ${data.email}`].join("\n");
  return {
    mailto: `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
