// ✏️ Edit this file with your real details. Everything on the portfolio reads from here.
export const site = {
  name: "Aksh",
  fullName: "Aksh Vaishnav", // e.g. "Aksh Vaishnav"
  role: "Full Stack Web Developer",
  location: "India · working with clients worldwide",
  email: "akshvaishnav595@gmail.com", // TODO: your business email
  whatsapp: "919904890905", // TODO: country code + number, digits only
  fiverr: "https://www.fiverr.com/users/aksh_vaishnav/", // TODO: your Fiverr profile URL
  upwork: "", // TODO: add once your Upwork profile is live
  linkedin: "", // TODO
  github: "https://github.com/akshvaishnav595-spec", // TODO: e.g. https://github.com/yourname
  siteUrl: "https://akshvaishnav.vercel.app", // TODO: your Vercel URL after deploy
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
