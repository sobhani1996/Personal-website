/**
 * Freelance offer switch.
 *
 * While I'm on a sponsored work visa I can't take on freelance projects, so
 * everything that offers work is switched off: the services, pricing and
 * consultancy pages, the profit calculator, the client brief, call booking,
 * prices, and the blog posts about my fees. The pages return 404 and leave the
 * sitemap, and their text is left out of the published site files.
 *
 * Set this to true to bring it all back. Copy that was rewritten for the
 * profile-only site (the home page intro, About, Contact and page
 * descriptions) keeps its new wording either way. The Canva cover of the
 * commission post is kept, unpublished, in client/offer-assets/blog/: move it
 * back to client/public/images/blog/ too (the other hidden posts' covers can
 * be regenerated).
 */
export const SHOW_FREELANCE_OFFER = false;

/** Shown wherever the site describes my current job. */
export const CURRENT_ROLE = {
  title: "Digital Marketing Manager",
  company: "Mud Pies",
  companyUrl: "https://mudpies.co.uk/",
};
