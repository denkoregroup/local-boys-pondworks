export const site = {
  name: "Local Boys Pondworks",
  phone: "302-265-8062",
  tel: "tel:+13022658062",
  sms: "sms:+13022658062",
  email: "localboyspondworks@gmail.com",
  facebook: "https://facebook.com/LocalBoysPondworks",
  instagram: "https://instagram.com/local_boys_pondworks",
};

export const pages = [
  { href: "/", label: "Home" },
  { href: "/our-work", label: "Our Work" },
  { href: "/meet-the-boys", label: "Meet the Boys" },
  { href: "/about", label: "About" },
  { href: "/contact-us", label: "Contact Us" },
];

export const themes = [
  { id: "water", label: "Water and stone" },
  { id: "koi", label: "Clean koi" },
  { id: "garden", label: "Garden" },
];

export const defaultTheme =
  themes.find((t) => t.id === process.env.NEXT_PUBLIC_THEME)?.id ?? "water";
