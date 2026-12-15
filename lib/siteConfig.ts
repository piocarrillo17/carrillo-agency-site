/**
 * Public site settings. Leave a value empty to hide that piece of the site.
 * Do not add reviews, ratings, client names, or team quotes that Pio has not supplied.
 */
export type SiteQuote = {
  quote: string
  name: string
  detail?: string
}

export const siteConfig = {
  name: "The Carrillo Agency",
  url: "https://www.thecarrilloagency.com",
  phoneDisplay: "(210) 870-5200",
  phoneTel: "2108705200",
  email: "piocarrillosfg@gmail.com",
  npn: "20849355",
  owner: "Pio Carrillo",
  /** Home office only. Not a claim about where coverage is offered. */
  city: "San Antonio",
  region: "Texas",
  /**
   * States where Pio holds an active license. Leave this empty to hide a state list.
   * Do not add a state until Pio confirms it. An empty list does not mean every state.
   */
  licensedStates: [] as string[],
  /** Google Business Profile URL. Empty hides the reviews link. */
  googleBusinessProfileUrl: "",
  /** Scheduling link for a 15-minute call. Empty hides the booking button. */
  bookingUrl: "",
  /** Real client reviews only. An empty list hides the section. */
  reviews: [] as SiteQuote[],
  /** Testimonials from people on this agency's own team. An empty list hides the section. */
  teamTestimonials: [] as SiteQuote[],
}

/** Already public in the website forms. Web3Forms treats this as an email alias, not a secret. */
export const WEB3FORMS_ACCESS_KEY = "989cce7b-565a-4ac2-b007-505e8848316c"

/**
 * Site key Web3Forms publishes for its hosted hCaptcha on free plans.
 * The secret stays with Web3Forms. No project secret is required.
 * https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha
 */
export const WEB3FORMS_HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2"
