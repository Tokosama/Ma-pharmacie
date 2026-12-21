export const WELCOME_COOKIE = "welcome_seen";

// À appeler côté navigateur : mémorise que l'accueil a été vu, pendant un an
export const markWelcomeSeen = () => {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${WELCOME_COOKIE}=1; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`;
};