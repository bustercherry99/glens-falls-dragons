import { groq } from "next-sanity";

// Next home game — used by the home NextGameCard.
export const nextHomeGameQuery = groq`
  *[_type == "game" && isHome == true && date >= now()]
    | order(date asc)[0] {
      _id,
      date,
      opponent,
      "promo": promoNight->{ title, slug, image },
      ticketUrl
    }
`;

// Next five games (home or away), for the home UpcomingGames strip.
export const upcomingGamesQuery = groq`
  *[_type == "game" && date >= now()]
    | order(date asc)[0...5] {
      _id,
      date,
      opponent,
      isHome,
      "promo": promoNight->{ title, slug },
      ticketUrl
    }
`;

// Full roster for /roster.
export const rosterQuery = groq`
  *[_type == "player" && season == $season]
    | order(number asc) {
      _id,
      fullName,
      number,
      position,
      bats,
      throws,
      college,
      hometown,
      headshot,
      slug
    }
`;

// Featured player for home spotlight. Reads from a site-settings singleton.
export const featuredPlayerQuery = groq`
  *[_type == "siteSettings"][0].featuredPlayer->{
    _id, fullName, number, position, bats, throws, college, hometown, headshot
  }
`;

// All promo nights for the /promo-nights grid.
export const promoNightsQuery = groq`
  *[_type == "promoNight" && date >= now()]
    | order(date asc) {
      _id,
      title,
      slug,
      date,
      description,
      image,
      "game": *[_type == "game" && references(^._id)][0]{ _id, date, opponent, ticketUrl }
    }
`;

// Sponsors grouped by tier for the /sponsors wall and home band.
export const sponsorsQuery = groq`
  *[_type == "sponsor"] | order(tier asc, name asc) {
    _id,
    name,
    tier,
    url,
    logo
  }
`;

// News list.
export const newsIndexQuery = groq`
  *[_type == "newsPost"] | order(publishedAt desc)[0...20] {
    _id, title, slug, publishedAt, excerpt, coverImage, "category": category
  }
`;
