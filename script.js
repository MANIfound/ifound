// =========================
// LocalStorage keys
// =========================
const LS_USERS   = "prop_users_v1";
const LS_SESSION = "prop_session_v1";
const LS_STATE   = "prop_state_v3";
const LS_GEOJSON = "prop_geojson_helsingborg_v4";
const LS_MAP_MODE= "prop_map_mode_v1";

// =========================
// Helpers
// =========================
// Räknas upp vid varje leverans. Syns överst i Console när sidan laddas,
// så att det går att se vilken version webbläsaren faktiskt kör.
const IFOUND_VERSION = "2026-12-16e";
// Grafisk profil 3 "Björk" (vald 16 dec 2026): björkvitt, skiffer, lingonrött,
// inget svart, inga feta typsnitt (högst 500). Logotypen: större ifound, mindre Home.
// Logotyp A (beslut 16 dec 2026): handskrivet "Home" under ordbilden ifound,
// som Ifound Travel. Mattias egen handstil, avritad från foto — ska ritas om
// av formgivare. Färgen styrs av CSS (.logo-home, currentColor).
const HOME_SIGNATUR = '<svg class="logo-home" role="img" aria-label="Home" xmlns="http://www.w3.org/2000/svg" viewBox="98 98 2807 1321"><g transform="translate(0.000000,1500.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none"> <path d="M4527 13906 c-70 -25 -102 -76 -112 -182 -4 -32 -16 -99 -27 -149 -34 -149 -31 -233 12 -292 50 -70 210 -392 210 -422 0 -14 -10 -46 -21 -71 -12 -25 -32 -79 -46 -120 -23 -71 -41 -107 -109 -225 -40 -68 -40 -164 -1 -250 15 -31 27 -70 27 -86 0 -52 -61 -381 -76 -410 -24 -48 -36 -171 -39 -409 -3 -297 -19 -466 -53 -545 -25 -58 -25 -67 -24 -253 1 -159 -1 -200 -15 -234 -19 -49 -24 -339 -9 -595 9 -153 9 -153 -37 -198 -26 -25 -51 -61 -57 -83 -25 -83 -38 -574 -20 -732 12 -102 -2 -225 -31 -282 -46 -90 -83 -437 -54 -511 16 -43 16 -58 5 -175 -8 -82 -10 -164 -5 -228 11 -151 10 -173 -18 -269 -44 -150 -46 -227 -8 -312 79 -181 7 -387 -164 -469 -94 -46 -285 -50 -443 -9 -53 13 -149 31 -212 40 -63 8 -142 20 -175 26 -76 14 -169 4 -251 -27 -64 -24 -65 -24 -154 -8 -50 8 -161 17 -248 18 -86 2 -188 9 -226 16 -120 22 -286 0 -286 -37 0 -7 19 -32 43 -56 23 -23 68 -74 99 -113 91 -114 102 -117 366 -111 174 4 233 9 297 26 105 27 133 26 191 -5 39 -21 69 -28 149 -34 76 -5 114 -13 160 -34 168 -76 289 -97 532 -94 294 4 308 -9 283 -257 -5 -55 -14 -203 -20 -330 -5 -126 -14 -273 -20 -325 -5 -52 -14 -171 -20 -265 -14 -241 -17 -263 -53 -325 -32 -56 -51 -286 -48 -585 4 -354 1 -682 -8 -785 -7 -87 -7 -182 0 -317 8 -137 7 -202 0 -230 -38 -131 -20 -441 35 -615 41 -131 42 -160 8 -240 -22 -53 -24 -67 -15 -98 27 -92 44 -197 51 -320 5 -79 14 -149 23 -170 8 -19 18 -56 21 -82 26 -179 232 -209 352 -51 47 61 50 102 20 228 -30 124 -32 178 -10 272 23 100 15 161 -36 259 -58 110 -66 184 -54 505 5 137 5 276 0 315 -5 41 -4 138 2 238 9 139 8 181 -4 245 -11 58 -15 142 -13 351 1 161 -3 331 -11 410 -11 119 -10 144 4 214 9 44 21 156 26 250 25 448 50 795 59 831 16 61 13 132 -10 245 -11 56 -19 121 -16 144 3 22 10 88 17 144 27 239 96 306 305 300 55 -1 143 1 195 6 85 7 109 5 225 -19 142 -30 171 -30 565 -5 207 13 431 -10 548 -57 58 -23 70 -24 175 -18 83 5 136 3 202 -9 61 -10 139 -15 240 -13 150 2 150 2 238 -38 150 -66 157 -134 30 -281 -60 -70 -65 -78 -104 -191 -17 -48 -42 -108 -56 -132 -14 -25 -38 -79 -53 -120 -15 -42 -48 -127 -74 -189 -54 -134 -57 -175 -21 -282 14 -42 25 -96 25 -126 0 -66 24 -121 124 -292 87 -148 94 -155 201 -212 342 -183 405 -194 673 -111 91 28 162 43 220 47 81 6 90 9 138 45 28 21 83 52 124 69 40 16 94 43 121 60 26 16 79 39 117 50 148 45 274 123 407 250 44 42 114 96 155 120 162 94 314 234 384 354 23 39 63 87 98 118 33 28 68 68 79 90 37 72 175 198 284 259 117 64 122 76 81 169 -37 82 -36 179 3 309 16 53 34 141 39 196 7 71 18 116 36 155 20 42 26 71 26 125 1 97 13 144 49 177 43 40 56 95 52 208 -9 215 -4 376 13 472 13 70 16 117 11 165 -4 38 -7 163 -8 278 -3 253 -13 290 -140 495 -75 122 -211 196 -342 184 -49 -4 -91 -1 -139 10 -70 17 -70 17 -145 -19 -173 -83 -233 -128 -266 -200 -21 -49 -24 -52 -83 -68 -90 -25 -113 -76 -71 -159 18 -36 20 -52 15 -122 -7 -84 19 -270 43 -315 28 -52 79 -9 115 98 14 40 41 97 60 125 19 28 53 76 74 107 41 59 72 157 72 226 0 104 83 148 165 88 17 -12 50 -27 75 -34 80 -23 175 -146 190 -248 5 -32 16 -94 25 -138 21 -102 39 -387 38 -580 -1 -82 -2 -193 -2 -245 0 -57 -9 -140 -23 -208 -19 -98 -20 -117 -9 -145 26 -64 25 -76 -12 -136 -67 -108 -225 -419 -241 -473 -8 -30 -34 -82 -57 -117 -39 -57 -43 -69 -51 -154 -29 -318 -29 -318 -145 -397 -43 -29 -105 -80 -139 -114 -83 -83 -168 -155 -234 -199 -30 -19 -88 -72 -128 -116 -40 -44 -100 -97 -133 -118 -33 -21 -79 -50 -103 -65 -23 -15 -82 -37 -131 -48 -97 -23 -139 -44 -171 -87 -34 -46 -233 -179 -304 -203 -137 -46 -571 -60 -671 -21 -83 32 -142 99 -213 244 -65 131 -66 165 -15 285 38 86 181 516 205 612 22 90 26 97 73 140 27 25 58 63 69 85 11 23 46 65 77 95 31 30 66 71 77 90 30 49 68 89 103 107 16 9 71 57 123 107 108 106 124 116 206 127 246 33 260 39 388 157 42 39 86 76 99 83 32 17 88 62 168 135 81 74 140 97 258 99 76 1 86 4 112 29 56 54 64 183 21 316 -10 30 -21 100 -24 155 -14 217 -30 222 -123 36 -89 -177 -121 -201 -272 -201 -229 -1 -317 -27 -373 -112 -57 -84 -57 -90 5 -156 123 -130 105 -163 -86 -166 -87 -1 -117 17 -117 71 0 65 -64 113 -150 113 -75 0 -158 -104 -171 -212 -13 -113 -64 -161 -214 -203 -33 -9 -85 -25 -115 -37 -104 -38 -195 -49 -460 -54 -179 -3 -275 -10 -322 -20 -53 -13 -81 -14 -140 -5 -40 5 -125 13 -188 16 -128 6 -170 13 -385 62 -181 42 -410 58 -690 48 -202 -7 -251 0 -428 59 -56 18 -136 37 -177 41 -124 11 -221 60 -257 128 -25 49 -22 186 7 262 53 144 52 139 29 264 -23 121 -22 269 2 371 6 27 9 130 7 255 -2 191 -1 213 16 245 11 19 25 69 32 110 7 41 20 109 29 150 14 61 17 121 14 330 -3 295 -4 259 9 555 6 127 17 262 25 300 45 210 73 459 66 585 -7 112 -2 168 24 270 26 101 27 122 37 520 11 422 14 462 43 560 23 76 35 197 47 455 13 297 15 319 46 405 25 69 27 88 28 235 1 88 7 204 14 258 11 84 11 118 -3 242 -18 161 -19 189 -10 491 16 508 -49 654 -258 580z"/> <path d="M1805 13774 c-118 -64 -142 -135 -157 -454 -14 -316 -14 -327 20 -412 48 -120 56 -196 33 -303 -32 -143 -27 -168 55 -288 47 -69 44 -111 -31 -347 -13 -41 -18 -93 -19 -205 -1 -82 -8 -189 -15 -236 -13 -79 -12 -95 10 -215 37 -208 37 -251 -5 -380 -26 -81 -36 -129 -36 -176 0 -36 -9 -109 -20 -163 -15 -71 -20 -128 -19 -209 3 -109 2 -113 -39 -218 -56 -141 -63 -203 -60 -528 3 -260 2 -278 -19 -335 -51 -143 -74 -245 -82 -368 -5 -68 -12 -130 -17 -138 -4 -7 -11 -119 -15 -249 -5 -195 -10 -251 -30 -330 -20 -82 -22 -115 -19 -240 9 -423 -5 -609 -55 -710 -65 -131 -69 -152 -43 -233 22 -68 22 -68 -6 -124 -22 -46 -29 -78 -36 -167 -5 -61 -14 -162 -20 -225 -13 -124 -10 -148 26 -264 35 -114 27 -251 -21 -323 -9 -14 -26 -74 -37 -133 -11 -58 -26 -142 -34 -186 -25 -128 -26 -613 -2 -729 24 -119 23 -183 -7 -320 -36 -168 -34 -255 10 -395 34 -109 34 -110 20 -178 -17 -84 -5 -401 18 -473 34 -104 59 -232 63 -330 3 -58 11 -127 19 -155 7 -27 18 -75 24 -106 7 -32 31 -88 57 -132 25 -43 53 -103 61 -135 41 -160 155 -255 308 -257 66 -1 100 -6 128 -20 146 -73 545 192 437 290 -31 28 -107 17 -347 -49 -84 -24 -134 -2 -286 123 -118 98 -149 202 -129 434 13 148 11 164 -52 422 -40 168 -42 186 -23 282 22 111 16 1162 -7 1260 -18 75 -19 86 -16 393 2 283 30 432 90 485 19 17 36 20 111 20 90 0 90 0 124 -40 65 -77 80 -36 57 160 -17 142 -39 194 -98 231 -80 51 -101 76 -123 149 -54 172 -54 343 -2 465 44 101 49 158 22 237 -26 77 -26 102 -1 150 16 33 20 65 24 233 3 113 9 208 16 225 7 17 13 82 15 145 2 96 8 132 34 214 26 82 31 116 31 195 0 108 32 362 53 431 29 91 47 261 57 535 16 407 22 458 70 615 40 131 42 138 35 225 -16 189 -5 473 20 540 12 33 25 98 29 145 4 47 15 139 24 205 10 71 16 165 14 230 -1 65 4 155 14 220 14 95 15 150 6 400 -9 289 -9 289 21 375 41 114 49 369 18 565 -31 188 -36 316 -17 414 33 171 23 271 -34 356 -74 110 -133 142 -195 109z"/> <path d="M11112 7180 c-88 -54 -100 -174 -28 -282 103 -158 78 -286 -65 -329 -113 -34 -145 -90 -84 -149 41 -40 75 -123 75 -183 -1 -54 -22 -101 -104 -223 -99 -149 -93 -177 55 -234 93 -35 198 -96 334 -192 50 -35 151 -97 225 -138 135 -75 135 -75 210 -74 103 1 209 27 310 77 85 42 85 42 127 122 125 240 286 235 334 -10 12 -65 5 -56 184 -219 153 -139 170 -149 245 -143 117 8 327 124 375 205 17 30 45 62 62 73 17 11 49 44 71 73 91 120 161 113 300 -30 144 -149 254 -177 409 -105 69 31 102 41 142 41 63 0 93 15 151 75 84 88 245 165 342 165 73 0 169 -74 215 -165 14 -27 49 -79 78 -115 28 -36 66 -86 84 -111 33 -48 71 -73 156 -107 28 -11 92 -45 143 -75 66 -39 110 -58 153 -66 72 -12 86 -22 109 -76 23 -52 43 -69 114 -95 32 -12 92 -46 135 -76 113 -80 139 -92 242 -108 52 -8 148 -34 214 -57 115 -39 126 -41 263 -44 191 -5 369 -22 468 -46 72 -17 124 -19 450 -20 365 -1 440 3 619 37 108 20 321 14 399 -10 75 -24 261 -8 386 34 124 42 336 51 745 32 355 -17 470 -12 655 27 136 29 163 31 425 36 367 8 478 29 662 125 62 32 364 59 461 40 99 -18 246 -8 347 24 87 28 167 32 310 16 225 -26 256 -25 306 9 86 58 281 95 459 86 132 -6 158 -4 285 20 134 26 145 27 260 15 151 -15 171 -8 263 91 80 86 111 102 173 87 113 -26 278 6 287 56 11 55 -54 96 -169 106 -56 5 -85 13 -108 29 -70 50 -157 38 -484 -66 -75 -24 -85 -25 -250 -18 -160 6 -176 6 -233 -14 -93 -33 -249 -50 -352 -40 -67 7 -98 6 -137 -5 -27 -8 -88 -20 -135 -26 -47 -6 -133 -17 -192 -24 -71 -9 -125 -23 -160 -39 -52 -25 -346 -51 -538 -48 -278 4 -317 3 -400 -18 -69 -17 -136 -23 -366 -31 -154 -5 -287 -11 -295 -14 -22 -8 -340 -44 -489 -56 -74 -6 -182 -19 -240 -30 -110 -20 -414 -37 -825 -47 -231 -6 -231 -6 -320 30 -50 19 -100 38 -112 42 -36 10 -128 -12 -213 -50 -97 -44 -210 -55 -361 -35 -89 12 -105 11 -156 -4 -57 -17 -60 -17 -183 9 -125 26 -125 26 -675 29 -329 2 -566 -1 -590 -7 -40 -10 -368 38 -445 64 -46 16 -65 60 -65 149 1 90 18 128 85 178 25 19 55 48 68 65 12 18 42 44 65 59 73 47 97 69 118 109 11 22 48 61 84 89 35 28 80 73 100 101 27 39 50 57 93 76 31 13 80 42 107 63 64 49 93 60 161 60 109 0 128 17 198 180 85 201 116 493 64 601 -62 125 -121 155 -282 144 -127 -9 -130 -10 -331 -146 -170 -114 -221 -163 -266 -250 -46 -90 -121 -172 -237 -259 -159 -119 -184 -147 -238 -270 -51 -119 -60 -130 -131 -177 -29 -18 -71 -58 -92 -87 -76 -102 -178 -143 -277 -112 -93 29 -305 258 -344 371 -54 156 -101 189 -226 162 -66 -14 -79 -14 -115 -2 -103 37 -198 4 -239 -82 -35 -71 -52 -87 -172 -165 -232 -150 -361 -151 -428 -4 -15 34 -44 76 -64 95 -34 33 -81 147 -101 249 -13 64 -124 139 -193 129 -37 -5 -148 -64 -189 -100 -13 -11 -32 -45 -43 -75 -11 -29 -31 -68 -45 -86 -13 -17 -37 -64 -54 -104 -115 -285 -355 -317 -433 -58 -11 39 -29 82 -38 96 -38 55 -62 116 -77 194 -28 152 -85 206 -203 191 -70 -9 -100 -25 -138 -73 -17 -21 -49 -51 -72 -67 -38 -26 -65 -63 -205 -280 -16 -25 -40 -63 -53 -84 -25 -43 -116 -125 -167 -151 -42 -22 -157 -7 -251 33 -32 13 -81 34 -109 45 -27 11 -77 28 -109 37 -96 27 -178 112 -211 220 -35 114 -33 125 36 250 73 133 77 152 50 239 -29 94 -27 130 13 212 94 191 113 319 53 375 -62 58 -146 75 -205 39z m5813 -760 c12 -39 -44 -103 -101 -113 -10 -2 -38 -22 -61 -45 -49 -47 -94 -60 -147 -42 -104 34 -23 110 144 135 6 1 46 33 76 61 38 37 78 38 89 4z"/> <path d="M28800 6177 c-30 -13 -73 -33 -95 -45 -22 -12 -49 -22 -60 -22 -11 0 -51 -12 -90 -25 -38 -14 -121 -34 -182 -45 -62 -12 -127 -27 -146 -35 -94 -39 -366 -85 -509 -85 -85 0 -184 -18 -298 -54 -41 -13 -124 -32 -185 -41 -60 -9 -173 -32 -250 -51 -241 -60 -257 -63 -365 -73 -62 -6 -141 -21 -192 -37 -85 -26 -90 -27 -170 -14 -117 18 -377 0 -445 -30 -85 -38 -404 -92 -503 -85 -59 4 -133 0 -245 -15 -195 -25 -195 -25 -195 -140 0 -101 11 -115 105 -135 110 -23 206 -15 345 30 25 8 117 21 205 30 192 18 259 31 277 52 33 40 70 44 154 16 117 -38 256 -43 303 -11 69 47 69 47 124 32 80 -21 131 -17 207 16 38 17 71 30 74 30 4 0 39 16 79 35 39 19 99 39 132 44 33 6 96 17 140 25 44 9 98 15 120 16 22 0 72 6 110 15 39 8 138 28 220 45 202 42 316 66 465 100 69 16 146 31 172 35 61 8 208 76 273 126 40 30 73 44 155 64 66 17 120 37 145 55 22 15 60 33 85 41 61 17 188 96 196 121 13 44 -68 51 -156 15z"/> </g></svg>';

// Mäklardemon (lokala demokonton, påhittade objekt och meddelanden) är dold
// inför testpersonerna. Koden ligger kvar; true visar den igen.
const MAKLARDEMO_PA = false;
// Utforska (flödet med exempelhus) pausad som egen flik 25 nov 2026. Vyn finns
// kvar och nås från startsidans förhandsvisning ("Se alla" m.fl.).
const UTFORSKA_PA = false;
console.info("[ifound] version " + IFOUND_VERSION);

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function safeJsonParse(value, fallback = null) {
  try { return JSON.parse(value); }
  catch { return fallback; }
}

// =========================
// KONTON — Supabase Auth på egen server (db.ifound.se)
// =========================
// Inloggningen sköts av servern. KONTO är en synkron kopia av vem som är
// inloggad, så att resten av appen kan fortsätta fråga loadSession() och
// getCurrentUser() utan att vänta. Den fylls av laddaKonto() vid start,
// inloggning och registrering, och töms vid utloggning.
//
// Mäklardemon (MOCK_BROKER_ACCOUNTS) är fortfarande lokal och använder
// prop_session_v1 med isBroker. Inget annat läser den nyckeln längre.
//
// prop_users_v1 håller bara lokala tillägg per konto (bostadsprofil, bilder)
// tills de flyttar till servern. Inga lösenord sparas där längre.
let KONTO = null;   // { id, email, namn, ar_admin }
let _sb = null;

// Länkar i mejl från servern (glömt lösenord, bekräfta e-post) landar här
// med besked i adressen. Läses innan supabase-js hinner tömma den.
const URL_AUTH = (() => {
  try {
    const h = new URLSearchParams((location.hash || "").replace(/^#/, ""));
    const q = new URLSearchParams(location.search || "");
    const v = k => h.get(k) || q.get(k);
    return { typ: v("type"), fel: v("error_description") || v("error"), kod: v("error_code") };
  } catch { return {}; }
})();
// Dit länkarna i mejlen ska leda. Okänd adress → servern faller tillbaka på SITE_URL.
const APP_URL = /^https?:/.test(location.origin) ? location.origin + location.pathname : "https://ifound.se/app";
function rensaAuthUrl() {
  try { history.replaceState(history.state, "", location.pathname); } catch {}
}

function sbKlient() {
  if (!_sb) {
    _sb = supabase.createClient(API_BASE_URL, API_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: "ifound_auth_v1" },
    });
  }
  return _sb;
}

// Huvuden för egna anrop mot servern. Inloggad: med kontots nyckel, så att
// servern vet vem som frågar (gillanden och områden följer då kontot).
async function rpcHeaders() {
  const h = { apikey: API_KEY, "Content-Type": "application/json" };
  if (KONTO) {
    try {
      const { data } = await sbKlient().auth.getSession();
      const t = data?.session?.access_token;
      if (t) h.Authorization = "Bearer " + t;
    } catch {}
  }
  return h;
}

// Gillanden, områden och ägaruppgifter i minnet gäller den som var
// inloggad (eller webbläsaren). Byts identitet måste allt hämtas om.
function aterstallDeladData() {
  try {
    for (const k of Object.keys(GILLANDE)) delete GILLANDE[k];
    _gillandeHamtat.clear();
    MINA_GILLANDEN = null;
    _minaGillandenGen++;
    MINA_BEVAKNINGAR = null;
    for (const k of Object.keys(AGARE)) delete AGARE[k];
    _agareHamtat.clear();
    for (const k of Object.keys(INTRESSE)) delete INTRESSE[k];
    _intresseHamtat.clear();
    MINA_SAMTAL = null;
    const s = loadState();
    s.myLikes = {};
    s.myInterests = {};
    delete s.interests; delete s.interestMessages;
    s.profile = { ...(s.profile || {}), watchedAreas: [] };
    saveState(s);
  } catch (e) { console.warn("aterstallDeladData:", e?.message); }
}

// Det webbläsaren gillat och bevakat innan inloggningen flyttas till kontot.
async function flyttaTillKonto() {
  try {
    const { data, error } = await sbKlient().rpc("flytta_till_konto", { vem: enhetsId() });
    if (error) throw error;
    const r = Array.isArray(data) ? data[0] : data;
    if (r && (r.gillanden || r.bevakningar)) {
      console.info(`[ifound] Flyttade ${r.gillanden} gillanden och ${r.bevakningar} områden till kontot.`);
    }
  } catch (e) {
    console.warn("Kunde inte flytta till kontot:", e?.message);
  }
  aterstallDeladData();
}

// Läser inloggningen och profilen från servern. Returnerar KONTO.
async function laddaKonto() {
  const fore = KONTO?.id || null;
  try {
    const { data } = await sbKlient().auth.getSession();
    const user = data?.session?.user;
    if (!user) { KONTO = null; return null; }
    let profil = null;
    try {
      let r = await sbKlient().from("profil").select("namn, ar_admin, roll, presentation, anvandarnamn").eq("id", user.id).maybeSingle();
      if (r.error) r = await sbKlient().from("profil").select("namn, ar_admin, roll, presentation").eq("id", user.id).maybeSingle();
      if (r.error) r = await sbKlient().from("profil").select("namn, ar_admin, roll").eq("id", user.id).maybeSingle();
      profil = r.data || null;
    } catch {}
    KONTO = {
      id: user.id,
      email: user.email,
      namn: profil?.namn || user.user_metadata?.namn || "",
      presentation: profil?.presentation || "",
      anvandarnamn: profil?.anvandarnamn || "",
      vill_claima: user.user_metadata?.vill_claima || null,
      ar_admin: !!profil?.ar_admin,
    };
    if (KONTO.id !== fore) await flyttaTillKonto();   // ny inloggning, inte en uppdatering
    speglaRoll(profil ? (profil.roll ?? null) : undefined);
    await hamtaMittAgarskap();
    MIN_BOSTAD = undefined;   // hämtas när Min sida öppnas
  } catch (e) {
    console.warn("Kunde inte läsa inloggningen:", e?.message);
    KONTO = null;
  }
  return KONTO;
}

function arAdmin() { return !!KONTO?.ar_admin; }

// Serverns felmeddelanden är på engelska. Översätt de vanliga.
// Felrutan i inloggnings- och registreringsformuläret (30 nov 2026). Förut
// kom felen som en kort toast som lätt missades.
function authFel(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = html;
  el.hidden = !html;
}

function tillInloggning() {
  const epost = document.getElementById("regEmail")?.value || "";
  switchTab("login");
  const f = document.getElementById("loginEmail");
  if (f && !f.value) f.value = epost;
  document.getElementById("loginPass")?.focus();
}

// Efter registreringen (30 nov 2026): en ruta som ligger kvar tills man
// stänger den. Förut kom en toast som försvann efter några sekunder.
function visaBekraftaEpost(email) {
  visaInforuta({
    ikon: "ti-mail",
    rubrik: "Bekräfta din e-post",
    punkter: [
      `Vi har skickat ett mejl till <strong>${escapeHtmlBasic(email)}</strong>.`,
      "Klicka på länken i mejlet för att aktivera kontot. Du kommer då tillbaka hit, inloggad.",
      "Inget mejl efter några minuter? Titta i skräpposten — avsändaren är noreply@ifound.se.",
    ],
    cta: {
      text: "Skicka mejlet igen",
      inte: "Okej, jag kollar mejlen",
      gor: async () => {
        const { error } = await sbKlient().auth.resend({ type: "signup", email, options: { emailRedirectTo: APP_URL } });
        if (error) toast(/rate|seconds|too many/i.test(error.message || "") ? "Vänta en minut innan du skickar igen." : "Kunde inte skicka just nu. Försök igen om en stund.");
        else { toast("Mejlet är skickat igen."); visaBekraftaEpost(email); }
      },
    },
  });
}

// Från felrutan vid inloggning: byt till registrering med e-posten ifylld.
function tillRegistrering() {
  const epost = document.getElementById("loginEmail")?.value || "";
  switchTab("reg");
  const f = document.getElementById("regEmail");
  if (f && !f.value) f.value = epost;
  document.getElementById("regAnvandarnamn")?.focus();
}

function kontoFel(error) {
  const m = String(error?.message || "");
  if (/invalid login credentials/i.test(m)) return "Fel e-post eller lösenord.";
  if (/already registered|already been registered|already exists/i.test(m)) return "Det finns redan ett konto på den e-posten. Logga in i stället.";
  if (/password should be at least|password is too short|weak password/i.test(m)) return "Lösenordet är för kort eller för enkelt. Använd minst 8 tecken.";
  if (/email not confirmed/i.test(m)) return "Bekräfta din e-post först — kolla inkorgen.";
  if (/banned/i.test(m)) return "Kontot är avstängt. Kontakta ifound om du tror att det är fel.";
  if (/for security purposes|only request this after/i.test(m)) return "Vänta en minut innan du begär en ny länk.";
  if (/different from the old password/i.test(m)) return "Välj ett annat lösenord än det gamla.";
  if (/rate limit|too many/i.test(m)) return "För många försök. Vänta en stund och prova igen.";
  if (/invalid email|unable to validate email/i.test(m)) return "E-postadressen ser inte rätt ut.";
  if (/failed to fetch|network/i.test(m)) return "Kunde inte nå servern. Kontrollera uppkopplingen.";
  return "Något gick fel: " + (m || "okänt fel");
}

function loadUsers()        { return safeJsonParse(localStorage.getItem(LS_USERS), {}) || {}; }
function saveUsers(u)       { localStorage.setItem(LS_USERS, JSON.stringify(u)); }

function loadSession() {
  if (KONTO) return { email: KONTO.email, id: KONTO.id };
  const lokal = safeJsonParse(localStorage.getItem(LS_SESSION), null);
  return lokal?.isBroker && MAKLARDEMO_PA ? lokal : null;   // bara mäklardemon
}
function saveSession(s)     { localStorage.setItem(LS_SESSION, JSON.stringify(s)); }   // bara mäklardemon
function clearSession() {
  localStorage.removeItem(LS_SESSION);
  if (KONTO) {
    KONTO = null;
    sbKlient().auth.signOut().catch(e => console.warn("Utloggning:", e?.message));
  }
  // Ägarskapet hör till kontot, inte till webbläsaren. Nästa konto i samma
  // webbläsare ska inte ärva det.
  MITT_AGARSKAP = undefined;
  MIN_BOSTAD = undefined;
  // Rollen hör till kontot. Nästa konto i samma webbläsare ska inte ärva den.
  try { const s = loadState(); if (s.profile) { delete s.profile.role; saveState(s); } } catch {}
  ADMIN_AGARSKAP = null;
  ADMIN_ANMALNINGAR = null;
  ADMIN_DATA = null;
  speglaAgarskap(null);
  aterstallDeladData();
}

// =========================
// ÄGARSKAP — ansökan, granskning och status (servern är källan)
// =========================
// EN väg: välj fastigheten på kartan i Ägarläge → "Detta är min fastighet"
// → formuläret → väntande ansökan → admin godkänner eller avslår.
//
// MITT_AGARSKAP: undefined = inte hämtat, null = inget, annars serverns rad
// { id, fastighet_id, beteckning, status, synlighet, skapad, granskad, lat, lon }.
// state.ownerParcelId och state.claimStatus är en kopia för vyerna, som
// läser dem synkront. De skrivs bara av speglaAgarskap().
let MITT_AGARSKAP = undefined;
let ADMIN_AGARSKAP = null;    // adminlistan, null = inte hämtad
let ADMIN_ANMALNINGAR = null; // anmälningar "det här är mitt hus"
let _adminAgarskapFel = false;

function speglaAgarskap(row) {
  const s = loadState();
  const fore = JSON.stringify([s.ownerParcelId || null, s.claimStatus || null]);
  const aktiv = !!row && (row.status === "pending" || row.status === "verified");
  s.ownerParcelId = aktiv ? String(row.fastighet_id) : null;
  s.claimStatus = row ? row.status : null;
  s.claimAvslagen = row?.status === "rejected" ? row.beteckning : null;
  if (aktiv) {
    const pid = s.ownerParcelId;
    s.parcelNames = s.parcelNames || {};
    s.parcelNames[pid] = row.beteckning;
    if (row.lat != null && row.lon != null) { s.ownerLat = row.lat; s.ownerLon = row.lon; }
    // Önskepris och hemstatus: servern är källan, vyerna läser kopian.
    s.wishPrices = s.wishPrices || {};
    if (row.onskepris != null) {
      s.wishPrices[pid] = {
        amount: Number(row.onskepris).toLocaleString("sv-SE"),
        value: Number(row.onskepris),
        visible: !!row.onskepris_synligt,
        updatedAt: row.andrad || null,
      };
    } else if (row.onskepris === null && "onskepris" in row) {
      delete s.wishPrices[pid];
    }
    if (row.hemstatus) s.claimData = { ...(s.claimData || {}), visibility: row.hemstatus };
  } else {
    delete s.ownerLat; delete s.ownerLon;
  }
  saveState(s);
  return fore !== JSON.stringify([s.ownerParcelId, s.claimStatus]);
}

// Returnerar true om något ändrades lokalt.
async function hamtaMittAgarskap() {
  if (!KONTO) { MITT_AGARSKAP = null; return speglaAgarskap(null); }
  try {
    const { data, error } = await sbKlient().rpc("mitt_agarskap");
    if (error) throw error;
    const row = Array.isArray(data) ? (data[0] || null) : (data || null);
    MITT_AGARSKAP = row;
    // Ett annat (eller inget) ägarskap än det profilen hämtades för: hämta om.
    const aktivtId = row && (row.status === "pending" || row.status === "verified") ? row.id : null;
    if (MIN_BOSTAD !== undefined && (MIN_BOSTAD?.fel || (MIN_BOSTAD?.agarskap_id || null) !== aktivtId)) {
      MIN_BOSTAD = undefined;
    }
    return speglaAgarskap(row);
  } catch (e) {
    // Behåll det som fanns. Ingen omritning, ingen loop.
    console.warn("Kunde inte hämta ägarskap:", e?.message);
    return false;
  }
}

// Dokumenttyper som godtas som bevis för ägande.
// Köpekontrakt togs bort som val 30 nov 2026 — för mycket känsligt (pris,
// underskrifter, bankuppgifter). Namnet finns kvar för äldre uppladdningar.
const BEVIS_TYPER = {
  lagfart:          "Lagfartsbevis (rekommenderas)",
  fastighetsutdrag: "Fastighetsutdrag (Lantmäteriet)",
  skatteverket:     "Beslut om fastighetsavgift/taxering (Skatteverket)",
  annat:            "Annat",
};
const BEVIS_NAMN = { ...BEVIS_TYPER, lagfart: "Lagfartsbevis", kopekontrakt: "Köpekontrakt eller köpebrev" };
const BEVIS_MAX_BYTE = 10 * 1024 * 1024;

function bevisValjareHtml(idPrefix) {
  return `
    <div class="bevis-info">
      <div><strong>Varför behöver vi det?</strong> Så att ingen annan kan låtsas äga ditt hus och läsa det som skrivs till dig. Först när vi vet att du är ägaren visar vi meddelanden, och då syns ditt önskepris och "till salu" för andra.</div>
      <div><strong>Är det säkert?</strong> Lagfartsbeviset är en offentlig uppgift som vem som helst kan beställa från <a href="https://www.lantmateriet.se" target="_blank" rel="noopener">Lantmäteriet</a>. Det kan inte användas för att sälja eller belåna ditt hus. Stryk gärna över personnumret. Bara ifound ser dokumentet, och vi raderar det när vi har kontrollerat det.</div>
      <div class="bevis-snart"><i class="ti ti-shield-check" aria-hidden="true"></i> Snart kan du i stället bekräfta dig med BankID.</div>
    </div>
    <select id="${idPrefix}Typ" class="input" style="width:100%;margin-bottom:8px;">
      ${Object.entries(BEVIS_TYPER).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
    </select>
    <input id="${idPrefix}Fil" type="file" accept="application/pdf,image/jpeg,image/png,image/heic,image/heif,image/webp" style="width:100%;font-size:12px;" />`;
}

// Kortet "Meddelanden" på Min sida — båda rollerna i samma lista.
function samtalKortHtml() {
  if (!KONTO) return "";
  const lista = MINA_SAMTAL;
  const tidText = (t) => {
    const d = new Date(t), idag = new Date();
    return d.toDateString() === idag.toDateString()
      ? d.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" })
      : d.toLocaleDateString("sv-SE", { day: "numeric", month: "short" });
  };
  const rad = (x) => `
    <button onclick="openSamtal('${escapeHtmlBasic(x.id)}')" style="width:100%;display:flex;gap:11px;align-items:flex-start;text-align:left;background:${x.olasta ? "var(--green-50)" : "transparent"};border:none;border-top:1px solid var(--hairline);padding:11px 6px;cursor:pointer;font-family:var(--font-body);">
      <i class="ti ${x.roll === "agare" ? "ti-home-heart" : "ti-message"}" style="font-size:18px;color:var(--green-600);margin-top:2px;flex-shrink:0;"></i>
      <div style="flex:1;min-width:0;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span class="beteckning" style="font-size:11.5px;color:var(--ink);">${escapeHtmlBasic(x.beteckning || "Fastighet")}</span>
          <span style="font-size:11px;color:var(--ink-muted);flex-shrink:0;">${tidText(x.senast)}</span>
        </div>
        <div style="font-size:12px;color:var(--ink-muted);margin-top:1px;">${x.roll === "agare" ? "Från " + escapeHtmlBasic(x.motpart) + " · till dig som ägare" : "Till ägaren"}</div>
        <div style="font-size:12.5px;color:${x.olasta ? "var(--ink)" : "var(--ink-soft)"};font-weight:${x.olasta ? 600 : 400};margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtmlBasic(x.senaste_text || "")}</div>
      </div>
      ${x.olasta ? `<span style="background:var(--green-600);color:#fff;border-radius:999px;font-size:11px;font-weight:500;padding:2px 8px;flex-shrink:0;margin-top:2px;">${x.olasta}</span>` : ""}
    </button>`;
  return `
    <div class="card" id="samtalKort" style="margin-bottom:12px;">
      <div class="card-title" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Meddelanden</span>
        ${olastaTotalt() ? `<span style="background:var(--green-600);color:#fff;border-radius:999px;font-size:11px;font-weight:500;padding:2px 9px;">${olastaTotalt()} nya</span>` : ""}
      </div>
      ${lista === null ? `<div style="font-size:12.5px;color:var(--ink-muted);">Hämtar…</div>`
        : lista.length ? lista.map(rad).join("")
        : `<div style="font-size:12.5px;color:var(--ink-muted);line-height:1.6;">Inga meddelanden ännu. Skriv till en ägare genom att markera intresse för ett hus på kartan.</div>`}
    </div>`;
}

async function openSamtal(id) {
  const x = (MINA_SAMTAL || []).find(s => s.id === id);
  if (!x) return;
  document.getElementById("samtal-overlay")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "samtal-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9000;display:flex;justify-content:center;align-items:flex-start;padding:20px;overflow-y:auto;overscroll-behavior:contain;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;padding:22px;width:100%;max-width:480px;margin:auto 0;font-family:var(--font-body);box-shadow:0 24px 64px rgba(0,0,0,.2);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;">
        <div>
          <div class="beteckning" style="font-size:12px;color:var(--ink);">${escapeHtmlBasic(x.beteckning || "Fastighet")}</div>
          ${x.roll === "agare"
            ? `<button class="samtal-profil-lank" onclick="visaIntressentProfil('${escapeHtmlBasic(x.id)}')">${escapeHtmlBasic(x.motpart)} <span>Visa profil</span></button>`
            : `<div style="font-size:15px;font-weight:500;color:var(--ink);margin-top:3px;">Ägaren</div>`}
        </div>
        <button id="samtalStang" style="width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);flex-shrink:0;">✕</button>
      </div>
      <div id="samtalTrad" style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow-y:auto;padding:4px 2px 10px;">
        <div style="font-size:12.5px;color:var(--ink-muted);">Hämtar…</div>
      </div>
      <div style="font-size:11px;color:var(--ink-muted);line-height:1.5;margin:8px 0 10px;padding:8px 10px;background:var(--surface-2);border-radius:8px;">
        <i class="ti ti-shield-lock"></i> Betala aldrig handpenning, deposition eller hyra innan ni träffats och du sett kontraktet. Telefonnummer och e-post kan skickas när båda har skrivit. Under testperioden kan ifound läsa meddelanden för att stoppa bedrägerier.
      </div>
      <textarea id="samtalText" class="input" placeholder="Skriv ett svar…" style="min-height:80px;"></textarea>
      ${x.roll === "intressent" ? `
      <div style="margin-top:8px;font-size:12px;color:var(--ink-soft);"><i class="ti ti-user" aria-hidden="true"></i> Du skriver som ${harAnvandarnamn() ? "@" + escapeHtmlBasic(mittAnvandarnamn()) : "ditt användarnamn"}. Ett meddelande kan tas tillbaka tills ägaren har läst det.</div>` : ""}
      <button id="samtalSkicka" class="btn-primary" style="width:100%;margin-top:12px;justify-content:center;">Skicka</button>
    </div>`;
  document.body.appendChild(overlay);
  const stang = () => {
    overlay.remove();
    hamtaMinaSamtal().then(() => {
      const el = document.getElementById("samtalKort");
      if (el) el.outerHTML = samtalKortHtml();
    });
  };
  overlay.addEventListener("click", e => { if (e.target === overlay) stang(); });
  document.getElementById("samtalStang").onclick = stang;

  const ladda = async () => {
    const trad = document.getElementById("samtalTrad");
    const { data, error } = await sbKlient().rpc("samtal_meddelanden", { sid: id });
    if (!trad) return;
    if (error) { trad.innerHTML = `<div style="font-size:12.5px;color:var(--clay);">Kunde inte hämta samtalet.</div>`; return; }
    trad.innerHTML = (data || []).map(m => `
      <div style="align-self:${m.min ? "flex-end" : "flex-start"};max-width:85%;display:flex;flex-direction:column;align-items:${m.min ? "flex-end" : "flex-start"};">
        <div style="background:${m.min ? "var(--green-600)" : "var(--surface-2)"};color:${m.min ? "#fff" : "var(--ink)"};border-radius:14px;padding:9px 12px;font-size:13px;line-height:1.5;word-wrap:break-word;"><span style="white-space:pre-wrap;">${escapeHtmlBasic(m.innehall)}</span>
          <div style="font-size:10px;opacity:.7;margin-top:3px;text-align:right;">${new Date(m.skapad).toLocaleString("sv-SE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}${m.min && x.roll === "intressent" ? (m.kan_tas_tillbaka ? " · inte läst än" : " · läst") : ""}</div>
        </div>
        ${m.kan_tas_tillbaka && m.id ? `<button class="ta-tillbaka" data-mid="${escapeHtmlBasic(m.id)}">Ta tillbaka</button>` : ""}
      </div>`).join("") || `<div style="font-size:12.5px;color:var(--ink-muted);">Inga meddelanden.</div>`;
    // Två steg: första klicket frågar, andra tar tillbaka.
    trad.querySelectorAll(".ta-tillbaka").forEach(b => {
      b.onclick = async () => {
        if (!b.dataset.saker) { b.dataset.saker = "1"; b.textContent = "Säker? Tryck igen för att ta tillbaka"; return; }
        b.disabled = true;
        const { error } = await sbKlient().rpc("ta_tillbaka_meddelande", { mid: b.dataset.mid });
        if (error) { toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte ta tillbaka just nu."); await ladda(); return; }
        toast("Meddelandet är borta. Ägaren ser det aldrig.");
        MINA_SAMTAL = null;
        await ladda();
      };
    });
    trad.scrollTop = trad.scrollHeight;
  };
  await ladda();


  document.getElementById("samtalSkicka").onclick = async () => {
    const ta = document.getElementById("samtalText");
    const btn = document.getElementById("samtalSkicka");
    const text = (ta?.value || "").trim();
    if (!text) { toast("Skriv något först."); return; }
    btn.disabled = true;
    const { error } = x.roll === "agare"
      ? await sbKlient().rpc("svara_meddelande", { sid: id, text_in: text })
      : await sbKlient().rpc("skicka_meddelande", { vald_fid: x.fastighet_id, text_in: text });
    btn.disabled = false;
    if (error) {
      toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte skicka just nu.");
      return;
    }
    ta.value = "";
    await ladda();
  };
}

// Laddar upp till förrådet (egen mapp), kopplar filen till ansökan och
// städar bort äldre filer i mappen. Returnerar true om allt gick.
async function laddaUppBevis(fil, typ) {
  if (!KONTO || !fil) return false;
  if (fil.size > BEVIS_MAX_BYTE) { toast("Filen är för stor. Högst 10 MB."); return false; }
  const ext = (fil.name.split(".").pop() || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
  const sokvag = `${KONTO.id}/${Date.now()}.${ext}`;
  const lager = sbKlient().storage.from("agarbevis");

  const up = await lager.upload(sokvag, fil, { contentType: fil.type || undefined, upsert: false });
  if (up.error) {
    console.warn("uppladdning:", up.error.message);
    toast(/mime|type/i.test(up.error.message || "")
      ? "Filtypen godtas inte. Använd PDF, JPG eller PNG."
      : "Kunde inte ladda upp filen just nu. Försök igen.");
    return false;
  }
  const { error } = await sbKlient().rpc("bifoga_bevis", { sokvag, typ });
  if (error) {
    await lager.remove([sokvag]).catch(() => {});
    toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte koppla filen till ansökan.");
    return false;
  }
  // Allt annat i den egna mappen är gammalt: en ersatt fil eller en fil från
  // en tidigare ansökan. Bort med det.
  try {
    const { data: lista } = await lager.list(KONTO.id, { limit: 100 });
    const gamla = (lista || []).map(f => `${KONTO.id}/${f.name}`).filter(x => x !== sokvag);
    if (gamla.length) await lager.remove(gamla);
  } catch {}
  await hamtaMittAgarskap();
  return true;
}

async function raderaBevisfil(sokvag) {
  if (!sokvag) return;
  try {
    const { error } = await sbKlient().storage.from("agarbevis").remove([sokvag]);
    if (error) throw error;
  } catch (e) {
    console.warn("Kunde inte radera bevisfil:", e?.message);
    toast("Obs: dokumentet kunde inte raderas automatiskt. Säg till, så tar vi bort det för hand.");
  }
}

// =========================
// BOSTADSPROFIL (4c) — rubrik, beskrivning och bilder på servern
// =========================
// Profilen hör till ägarskapet, inte till kontot (beslut 26 okt): den
// försvinner när ägarskapet avslutas. Andra ser den i kartpanelen när
// ägarskapet är godkänt och ingen anmälan är öppen. Servern: bostad.sql.
//
// MIN_BOSTAD: undefined = inte hämtad, null = ingen fastighet kopplad,
//   { fel: true } = hämtningen misslyckades (formuläret låses, så att en
//   tom ruta aldrig skriver över det som finns på servern),
//   annars { agarskap_id, rubrik, beskrivning, bilder: [{id, sokvag}], dold }.
// BOSTAD[fid]: det besökare ser — { agarskap_id, rubrik, beskrivning,
//   bilder: [sokvag] } eller null (ingen profil att visa).
let MIN_BOSTAD = undefined;
let _minBostadPagar = false;
const BOSTAD = {};
const _bostadHamtad = new Set();
const BOSTAD_FORRAD = "bostadsbilder";
const BOSTAD_MAX_BILDER = 3;

function bildUrl(sokvag) {
  return `${API_BASE_URL}/storage/v1/object/public/${BOSTAD_FORRAD}/` +
    String(sokvag).split("/").map(encodeURIComponent).join("/");
}

// Serverns egna felmeddelanden är skrivna på svenska för användaren.
function svenskFel(error, reserv) {
  const m = error?.message || "";
  return /[åäöÅÄÖ]/.test(m) ? m : reserv;
}

async function hamtaMinBostad() {
  if (!KONTO) { MIN_BOSTAD = null; return; }
  try {
    const { data, error } = await sbKlient().rpc("min_bostad");
    if (error) throw error;
    const r = Array.isArray(data) ? (data[0] || null) : (data || null);
    MIN_BOSTAD = r ? { ...r, bilder: Array.isArray(r.bilder) ? r.bilder : [] } : null;
  } catch (e) {
    console.warn("Kunde inte hämta bostadsprofilen:", e?.message);
    MIN_BOSTAD = { fel: true };
  }
}

async function sparaMinBostad(rubrik, beskrivning) {
  const { error } = await sbKlient().rpc("spara_bostad", { rubrik_in: rubrik, beskrivning_in: beskrivning });
  if (error) { toast(svenskFel(error, "Kunde inte spara profilen just nu. Försök igen.")); return false; }
  await hamtaMinBostad();
  return true;
}

function dataUrlTillBlob(dataUrl) {
  const [huvud, b64] = String(dataUrl).split(",");
  const mime = (huvud.match(/data:([^;]+)/) || [])[1] || "image/jpeg";
  const bin = atob(b64 || "");
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Blob([u], { type: mime });
}

// Bilden är redan nedskalad och omgjord till JPEG av readImageAsDataUrl,
// vilket också tar bort platsdata (EXIF) ur originalet.
async function laddaUppBostadsbild(dataUrl) {
  if (!KONTO) return false;
  const sokvag = `${KONTO.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const lager = sbKlient().storage.from(BOSTAD_FORRAD);
  const up = await lager.upload(sokvag, dataUrlTillBlob(dataUrl), { contentType: "image/jpeg", upsert: false });
  if (up.error) {
    console.warn("bilduppladdning:", up.error.message);
    toast("Kunde inte ladda upp bilden just nu. Försök igen.");
    return false;
  }
  const { error } = await sbKlient().rpc("lagg_till_bild", { sokvag });
  if (error) {
    await lager.remove([sokvag]).catch(() => {});
    toast(svenskFel(error, "Kunde inte spara bilden just nu."));
    return false;
  }
  return true;
}

async function taBortBostadsbild(id) {
  const { data: fil, error } = await sbKlient().rpc("ta_bort_bild", { bid: id });
  if (error) { toast(svenskFel(error, "Kunde inte ta bort bilden just nu.")); return false; }
  // Misslyckas raderingen ligger filen kvar i städkön, som admin tömmer.
  if (fil) await sbKlient().storage.from(BOSTAD_FORRAD).remove([fil]).catch(() => {});
  return true;
}

// Efter "Byt fastighet": allt i den egna bildmappen hörde till det gamla
// ägarskapet. Raderna är redan borta på servern.
async function rensaMinaBostadsbilder() {
  if (!KONTO) return;
  try {
    const lager = sbKlient().storage.from(BOSTAD_FORRAD);
    const { data } = await lager.list(KONTO.id, { limit: 100 });
    const filer = (data || []).map(f => `${KONTO.id}/${f.name}`);
    if (filer.length) await lager.remove(filer);
  } catch (e) { console.warn("Kunde inte rensa bildmappen:", e?.message); }
}

// Det besökare ser. Ett anrop per fastighet och sidladdning; misslyckas det
// försöker vi inte igen förrän nästa laddning (ingen omritningsloop).
async function hamtaBostad(fid) {
  _bostadHamtad.add(fid);
  try {
    const res = await fetch(`${API_BASE_URL}/rest/v1/rpc/bostad_for`, {
      method: "POST", headers: await rpcHeaders(), body: JSON.stringify({ vald_fid: fid }),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const rows = await res.json();
    const r = Array.isArray(rows) ? (rows[0] || null) : null;
    BOSTAD[fid] = r ? { ...r, bilder: Array.isArray(r.bilder) ? r.bilder : [] } : null;
    return true;
  } catch (e) {
    console.warn("bostad_for:", e?.message);
    return false;
  }
}

function glomBostad(fid) { delete BOSTAD[fid]; _bostadHamtad.delete(fid); }

async function anmalInnehall(pid, aid, name) {
  if (!KONTO) {
    openAuthModal("reg");
    toast("Skapa ett konto eller logga in för att anmäla.");
    return;
  }
  const text = prompt(`Anmäl innehållet för ${name}.\n\nVad är fel med texten eller bilderna? Profilen döljs medan vi tittar på det.`, "");
  if (text === null) return;
  const { error } = await sbKlient().rpc("anmal_innehall", { aid, text_in: text });
  if (error) { toast(svenskFel(error, "Kunde inte skicka anmälan just nu.")); return; }
  toast("Tack. Profilen är dold tills vi har tittat på den.");
  BOSTAD[pid] = null;
  if (window._currentPanelFeature) renderParcelPanel(window._currentPanelFeature);
}

// Bilden i full storlek. Klick var som helst stänger.
function visaBild(url) {
  document.getElementById("bildVisning")?.remove();
  const el = document.createElement("div");
  el.id = "bildVisning";
  el.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,20,10,.88);display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out;";
  el.innerHTML = `<img src="${url}" alt="" style="max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4);" />`;
  el.onclick = () => el.remove();
  document.body.appendChild(el);
}

// =========================
// INFORUTOR (14 nov 2026)
// =========================
// Kort på Min sida: det ägare ser när man skriver.
function profilKortHtml(redigera = false) {
  if (!KONTO) return "";
  const klar = harAnvandarnamn();
  const inner = redigera || !klar
    ? `${klar ? "" : `<div class="profil-falt-hjalp" style="margin:0 0 8px;">Välj ett användarnamn innan du skriver till en ägare. Det är det ägaren ser.</div>`}
       <label class="profil-falt-etikett" for="dashAnvandarnamn">Användarnamn</label>
       ${anvandarnamnFaltHtml("dash", mittAnvandarnamn())}
       <label class="profil-falt-etikett" for="dashPresentation">Om mig <span style="text-transform:none;letter-spacing:0;font-weight:400;">(frivilligt)</span></label>
       <textarea id="dashPresentation" class="input" maxlength="400" rows="3" placeholder="Ex: Vi är en familj med två barn som letar hus i Pålsjö.">${escapeHtmlBasic(KONTO?.presentation || "")}</textarea>
       <div style="display:flex;gap:8px;margin-top:10px;">
         <button class="save-btn" style="flex:1;" onclick="sparaProfilDash()">Spara</button>
         ${klar ? `<button class="panel-btn" style="flex:none;" onclick="document.getElementById('profilKort').outerHTML = profilKortHtml()">Avbryt</button>` : ""}
       </div>`
    : `<div style="font-size:15px;font-weight:500;color:var(--ink);">@${escapeHtmlBasic(mittAnvandarnamn())}</div>
       ${KONTO.presentation ? `<div style="font-size:13px;color:var(--ink-soft);line-height:1.55;margin-top:4px;">”${escapeHtmlBasic(KONTO.presentation)}”</div>` : ""}
       <div class="profil-falt-hjalp">Det här ser ägare du skriver till.</div>
       <button class="panel-btn" style="margin-top:10px;" onclick="document.getElementById('profilKort').outerHTML = profilKortHtml(true)"><i class="ti ti-pencil"></i> Ändra</button>`;
  return `
    <div class="card" id="profilKort" style="margin-bottom:12px;">
      <div class="card-title">Din profil</div>
      ${inner}
    </div>`;
}

async function sparaProfilDash() {
  if (!(await sparaAnvandarnamnFalt("dash"))) return;
  const pres = (document.getElementById("dashPresentation")?.value || "").trim();
  if (pres !== String(KONTO?.presentation || "").trim()) {
    const { data, error } = await sbKlient().rpc("spara_presentation", { text_in: pres });
    if (error) { toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte spara texten just nu."); return; }
    KONTO.presentation = typeof data === "string" ? data : pres;
  }
  toast("Profilen är sparad.");
  const el = document.getElementById("profilKort");
  if (el) el.outerHTML = profilKortHtml();
}

// Ägaren öppnar profilen för den som skrivit.
async function visaIntressentProfil(sid) {
  const { data, error } = await sbKlient().rpc("intressent_profil", { sid });
  const p = Array.isArray(data) ? data[0] : data;
  if (error || !p) { toast("Kunde inte hämta profilen just nu."); return; }
  const sedan = p.medlem_sedan ? new Date(p.medlem_sedan).toLocaleDateString("sv-SE", { month: "long", year: "numeric" }) : "";
  visaInforuta({
    ikon: "ti-user",
    rubrik: "@" + escapeHtmlBasic(p.anvandarnamn || p.fornamn || "intressent"),
    punkter: [
      p.presentation ? `”${escapeHtmlBasic(p.presentation)}”` : "Har inte skrivit något om sig själv än.",
      sedan ? `Medlem på ifound sedan ${sedan}.` : "",
      "ifound visar aldrig namn, e-post eller telefon. Vill ni byta kontaktuppgifter gör ni det i samtalet när båda har skrivit.",
    ].filter(Boolean),
    ok: "Stäng",
  });
}

// Användarnamn (30 nov 2026): meddelanden skickas från @namn, som väljs när
// kontot skapas. "Om mig" är frivilligt.
const ANVANDARNAMN_RE = /^[A-Za-z0-9_ÅÄÖåäöÉé]{3,20}$/;
function mittAnvandarnamn() { return String(KONTO?.anvandarnamn || "").trim(); }
function harAnvandarnamn() { return !!mittAnvandarnamn(); }
function rensaAnvandarnamn(v) { return String(v || "").trim().replace(/^@+/, ""); }
// Kvar för äldre anrop: profilen räknas som klar när användarnamnet finns.
function profilKomplett() { return harAnvandarnamn(); }

// Fältet för användarnamn. Prefix skiljer intresserutan, Min sida och registreringen åt.
function anvandarnamnFaltHtml(prefix, varde = "") {
  return `
    <div class="anv-falt">
      <span class="anv-at">@</span>
      <input id="${prefix}Anvandarnamn" class="input" maxlength="21" autocomplete="username" autocapitalize="none" spellcheck="false"
             placeholder="t.ex. husjagaren_hbg" value="${escapeHtmlBasic(varde)}" oninput="this.value = this.value.replace(/^@+/, '').replace(/\s/g, '_')" />
    </div>
    <div class="profil-falt-hjalp">3–20 tecken: bokstäver, siffror och understreck. Syns för ägare du skriver till.</div>`;
}

// Spara användarnamnet från ett fält. Returnerar true när det gick.
async function sparaAnvandarnamnFalt(prefix) {
  const falt = document.getElementById(prefix + "Anvandarnamn");
  const nytt = rensaAnvandarnamn(falt?.value);
  if (!ANVANDARNAMN_RE.test(nytt)) { toast("Användarnamnet ska vara 3–20 tecken: bokstäver, siffror och understreck."); falt?.focus(); return false; }
  if (nytt === mittAnvandarnamn()) return true;
  const { data, error } = await sbKlient().rpc("valj_anvandarnamn", { n: nytt });
  if (error) { toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte spara användarnamnet just nu."); falt?.focus(); return false; }
  KONTO.anvandarnamn = typeof data === "string" ? data : nytt;
  return true;
}

// Förnamnet (första ordet i kontots namn) — bara för hälsningar.
function minFornamn() {
  return String(KONTO?.namn || "").trim().split(/\s+/)[0] || "";
}

// En ruta efter varje handling: vad det betyder, vem som ser det och vad
// som händer nu. Gilla-rutan visas första gången (och för utloggade några
// gånger till, med erbjudande om konto). Intresse-rutan visas varje gång,
// eftersom den är bekräftelsen. Texterna är platshållare tills
// kommunikationsansvarig satt orden.
const INFO_SEDD_NYCKEL = "ifound_inforutor_v1";
function infoSedd(k) { try { return !!JSON.parse(localStorage.getItem(INFO_SEDD_NYCKEL) || "{}")[k]; } catch { return false; } }
function markeraInfoSedd(k) {
  try { const o = JSON.parse(localStorage.getItem(INFO_SEDD_NYCKEL) || "{}"); o[k] = true; localStorage.setItem(INFO_SEDD_NYCKEL, JSON.stringify(o)); } catch {}
}

function visaInforuta({ ikon = "ti-info-circle", rubrik, punkter = [], cta = null, ok = "Jag förstår" }) {
  document.getElementById("inforuta")?.remove();
  const el = document.createElement("div");
  el.id = "inforuta";
  el.className = "inforuta-bakgrund";
  el.innerHTML = `
    <div class="inforuta" role="dialog" aria-modal="true" aria-labelledby="inforutaRubrik">
      <button class="inforuta-stang" aria-label="Stäng"><i class="ti ti-x" aria-hidden="true"></i></button>
      <span class="inforuta-ikon"><i class="ti ${ikon}" aria-hidden="true"></i></span>
      <h2 id="inforutaRubrik">${rubrik}</h2>
      <ul>${punkter.map(p => `<li>${p}</li>`).join("")}</ul>
      ${cta ? `<button class="btn-primary inforuta-knapp" id="inforutaCta">${cta.text}</button>` : ""}
      <button class="${cta ? "btn-ghost" : "btn-primary"} inforuta-knapp" id="inforutaOk">${cta ? (cta.inte || "Inte nu") : ok}</button>
    </div>`;
  const stang = () => el.remove();
  el.addEventListener("click", e => { if (e.target === el) stang(); });
  el.querySelector(".inforuta-stang").onclick = stang;
  el.querySelector("#inforutaOk").onclick = stang;
  if (cta) el.querySelector("#inforutaCta").onclick = () => { stang(); cta.gor(); };
  document.body.appendChild(el);
  el.querySelector("#inforutaOk").focus();
}

const KONTO_TEXT_GILLA = "Skapa ett gratis konto så sparas dina gillade hus.";
const GILLA_RAKNARE = "ifound_gilla_utloggad_v1";

// Efter ett gillande. Utloggad: rutan visas vid första gillandet och sedan
// var tredje (1, 4, 7 …). Inloggad: bara första gången, annars en toast.
function efterGillande(name) {
  const inloggad = !!loadSession()?.email;
  let visa;
  if (inloggad) {
    visa = !infoSedd("gilla_inloggad");
    if (visa) markeraInfoSedd("gilla_inloggad");
  } else {
    let n = 0;
    try { n = (parseInt(localStorage.getItem(GILLA_RAKNARE), 10) || 0) + 1; localStorage.setItem(GILLA_RAKNARE, String(n)); } catch {}
    visa = n === 0 || (n - 1) % 3 === 0;
  }
  if (!visa) { toast("Huset är gillat."); return; }
  visaInforuta({
    ikon: "ti-heart",
    rubrik: `Du gillar ${escapeHtmlBasic(name)}`,
    punkter: inloggad
      ? ["Ägaren får se att någon har gillat huset.", "Huset finns nu under Sparade på Min sida."]
      : ["Ägaren får se att någon har gillat huset.", "Vill du ha kvar dina gillade hus? Skapa ett konto – det är gratis."],
    cta: inloggad ? null : { text: "Skapa konto", inte: "Inte nu", gor: () => openAuthModal("reg", KONTO_TEXT_GILLA) },
    ok: "Okej",
  });
}

// Efter skickat intresse — alltid, eftersom det är bekräftelsen.
function efterIntresse(pid, name, medMeddelande) {
  const agare = isParcelClaimed(pid);
  visaInforuta({
    ikon: "ti-star",
    rubrik: agare ? "Ägaren har fått ditt intresse" : "Ditt intresse är sparat",
    punkter: agare
      ? ["Ägaren ser att någon på riktigt vill bo i huset.", medMeddelande ? "Ägaren ser ditt användarnamn och ditt meddelande — inte ditt namn eller din e-post." : "Ditt namn syns inte.", "Om ägaren svarar hittar du svaret på Min sida."]
      : ["Ägaren finns inte på ifound än. När ägaren går med får hen se att du är intresserad.", medMeddelande ? "Ägaren ser ditt användarnamn och ditt meddelande — inte ditt namn eller din e-post." : "Ditt namn syns inte."],
    ok: "Okej",
  });
}

// "Gilla eller intresse – vad är skillnaden?" under knapparna i panelen.
function visaSkillnadGillaIntresse() {
  visaInforuta({
    ikon: "ti-help-circle",
    rubrik: "Gilla eller visa intresse?",
    punkter: [
      "<strong>Gilla</strong> – \"Snyggt hus!\" Ägaren ser att någon gillar det.",
      "<strong>Visa intresse</strong> – \"Jag skulle vilja bo här.\" Du kan skriva till ägaren, och ägaren kan svara dig.",
      "Inget av dem är bindande. Att gilla och visa intresse är anonymt. Skriver du till ägaren ser hen ditt användarnamn.",
    ],
    ok: "Okej",
  });
}

// =========================
// FAKTA OM HUSET (14 nov 2026)
// =========================
// Strukturerade uppgifter i bostadsprofilen. Allt är frivilligt. Servern
// (bostad-2.sql, bostad_fakta_tvatta) har samma lista och avvisar allt annat
// — ändras ett fält här måste det ändras där också.
const FAKTA_GRUPPER = [
  { rubrik: "Huset", falt: [
    { k: "byggar",       typ: "tal",   etikett: "Byggår",       ikon: "ti-calendar", ph: "1962" },
    { k: "boarea",       typ: "tal",   etikett: "Boarea",       ikon: "ti-ruler-2",  enhet: "m²", ph: "140" },
    { k: "biarea",       typ: "tal",   etikett: "Biarea",       ikon: "ti-stairs-down", enhet: "m²", ph: "40" },
    { k: "rum",          typ: "tal",   etikett: "Antal rum",    ikon: "ti-door",     ph: "5" },
    { k: "renoverat_ar", typ: "tal",   etikett: "Senast större renovering", ikon: "ti-tools", ph: "2019" },
    { k: "renoverat",    typ: "flera", etikett: "Renoverat",    ikon: "ti-hammer",
      val: { kok: "Kök", badrum: "Badrum", tak: "Tak", fonster: "Fönster", fasad: "Fasad", el: "El", stammar: "Stammar", dranering: "Dränering" } },
  ]},
  { rubrik: "Energi och drift", falt: [
    { k: "uppvarmning",  typ: "flera", etikett: "Uppvärmning",  ikon: "ti-flame",
      val: { fjarrvarme: "Fjärrvärme", bergvarme: "Bergvärme", jordvarme: "Jordvärme", luftvatten: "Luft/vatten", luftluft: "Luft/luft", direktel: "Direktverkande el", vattenburen_el: "Vattenburen el", pellets: "Pellets", ved: "Ved", olja: "Olja", gas: "Gas" } },
    { k: "energiklass",  typ: "ett",   etikett: "Energiklass",  ikon: "ti-leaf",
      val: { A: "A", B: "B", C: "C", D: "D", E: "E", F: "F", G: "G" } },
    { k: "driftkostnad", typ: "tal",   etikett: "Driftkostnad", ikon: "ti-receipt", enhet: "kr/år", ph: "38 000" },
    { k: "solceller",    typ: "janej", etikett: "Solceller",    ikon: "ti-solar-panel", detalj: { k: "solceller_kwp", etikett: "Effekt", enhet: "kWp", ph: "10" } },
    { k: "hembatteri",   typ: "janej", etikett: "Hembatteri",   ikon: "ti-battery-charging", detalj: { k: "hembatteri_kwh", etikett: "Storlek", enhet: "kWh", ph: "10" } },
    { k: "laddbox",      typ: "janej", etikett: "Laddbox för elbil", ikon: "ti-charging-pile" },
    { k: "fiber",        typ: "janej", etikett: "Fiber",        ikon: "ti-wifi" },
    { k: "braskamin",    typ: "janej", etikett: "Braskamin",    ikon: "ti-flame" },
  ]},
  { rubrik: "Ute", falt: [
    { k: "tradgard",     typ: "ett",   etikett: "Trädgård",     ikon: "ti-plant-2",
      val: { ingen: "Ingen", liten: "Liten", mellan: "Mellanstor", stor: "Stor" } },
    { k: "garage",       typ: "ett",   etikett: "Garage",       ikon: "ti-car-garage",
      val: { ingen: "Inget", carport: "Carport", garage: "Garage", dubbelgarage: "Dubbelgarage" } },
    { k: "vaxthus",      typ: "janej", etikett: "Växthus",      ikon: "ti-building-greenhouse" },
    { k: "altan",        typ: "janej", etikett: "Altan eller uteplats", ikon: "ti-armchair" },
    { k: "pool",         typ: "janej", etikett: "Pool",         ikon: "ti-pool" },
    { k: "forrad",       typ: "janej", etikett: "Förråd eller attefallshus", ikon: "ti-building-warehouse" },
  ]},
];

const _faktaTal = n => Number(n).toLocaleString("sv-SE");

// Ett fälts värde som text, eller "" om det saknas.
function faktaVarde(f, fakta) {
  const v = fakta?.[f.k];
  if (v === undefined || v === null || v === "" || v === false) return "";
  if (f.typ === "tal") return f.k === "byggar" || f.k === "renoverat_ar" ? String(v) : `${_faktaTal(v)}${f.enhet ? " " + f.enhet : ""}`;
  if (f.typ === "ett") return f.val[v] || "";
  if (f.typ === "flera") return (Array.isArray(v) ? v : []).map(x => f.val[x]).filter(Boolean).join(", ");
  if (f.typ === "janej") {
    const d = f.detalj && fakta?.[f.detalj.k];
    return d ? `Ja, ${_faktaTal(d)} ${f.detalj.enhet}` : "Ja";
  }
  return "";
}

// Kort rad till panelen: "Byggt 1962 · 142 m² · Bergvärme".
function faktaSammanfattning(fakta) {
  if (!fakta) return "";
  const delar = [];
  if (fakta.byggar) delar.push(`Byggt ${fakta.byggar}`);
  if (fakta.boarea) delar.push(`${_faktaTal(fakta.boarea)} m²`);
  if (fakta.rum) delar.push(`${fakta.rum} rum`);
  const up = faktaVarde(FAKTA_GRUPPER[1].falt[0], fakta);
  if (up) delar.push(up.split(", ")[0]);
  if (fakta.solceller) delar.push("Solceller");
  return delar.join(" · ");
}

// Husets sida: rutor med ikon, etikett och värde, grupperade.
function faktaVisningHtml(fakta) {
  if (!fakta || !Object.keys(fakta).length) return "";
  const grupper = FAKTA_GRUPPER.map(g => {
    const rutor = g.falt.map(f => {
      const v = faktaVarde(f, fakta);
      return v ? `<div class="fakta-ruta"><i class="ti ${f.ikon}" aria-hidden="true"></i><div><span>${f.etikett}</span><strong>${escapeHtmlBasic(v)}</strong></div></div>` : "";
    }).join("");
    return rutor ? `<div class="fakta-grupp"><div class="fakta-grupp-rubrik">${g.rubrik}</div><div class="fakta-rutnat">${rutor}</div></div>` : "";
  }).join("");
  return grupper ? `<div class="hus-fakta-sektion"><h2 class="hus-sektion-rubrik">Fakta om huset</h2>${grupper}<div class="fakta-kalla">Uppgifterna är ägarens egna.</div></div>` : "";
}

// Formuläret på Min sida.
function faktaFormularHtml(fakta) {
  fakta = fakta || {};
  const chip = (k, v, text, pa, flera) =>
    `<button type="button" class="fakta-chip" data-k="${k}" data-v="${v}" data-flera="${flera ? 1 : 0}" aria-pressed="${pa ? "true" : "false"}">${text}</button>`;
  const falt = f => {
    if (f.typ === "tal") return `
      <label class="fakta-falt">
        <span><i class="ti ${f.ikon}" aria-hidden="true"></i> ${f.etikett}</span>
        <span class="fakta-input-rad"><input class="input" type="text" inputmode="numeric" autocomplete="off" data-k="${f.k}" value="${fakta[f.k] ?? ""}" placeholder="${f.ph || ""}" />${f.enhet ? `<em>${f.enhet}</em>` : ""}</span>
      </label>`;
    if (f.typ === "ett" || f.typ === "flera") return `
      <div class="fakta-falt fakta-falt-bred">
        <span><i class="ti ${f.ikon}" aria-hidden="true"></i> ${f.etikett}${f.typ === "flera" ? ' <small>välj en eller flera</small>' : ""}</span>
        <div class="fakta-chips">${Object.entries(f.val).map(([v, t]) =>
          chip(f.k, v, t, f.typ === "flera" ? (fakta[f.k] || []).includes(v) : fakta[f.k] === v, f.typ === "flera")).join("")}</div>
      </div>`;
    if (f.typ === "janej") return `
      <div class="fakta-falt">
        <button type="button" class="fakta-janej" data-k="${f.k}" aria-pressed="${fakta[f.k] ? "true" : "false"}">
          <i class="ti ${f.ikon}" aria-hidden="true"></i> ${f.etikett}<i class="ti ti-check fakta-bock" aria-hidden="true"></i>
        </button>
        ${f.detalj ? `<span class="fakta-input-rad fakta-detalj"><input class="input" type="text" inputmode="decimal" autocomplete="off" data-k="${f.detalj.k}" value="${fakta[f.detalj.k] ?? ""}" placeholder="${f.detalj.etikett} (${f.detalj.ph})" aria-label="${f.etikett}: ${f.detalj.etikett.toLowerCase()}" /><em>${f.detalj.enhet}</em></span>` : ""}
      </div>`;
    return "";
  };
  const ifyllda = g => g.falt.filter(f => faktaVarde(f, fakta)).length;
  return `
    <div class="fakta-form" id="faktaForm">
      <div class="fakta-form-rubrik">Fakta om huset</div>
      <div class="fakta-form-sub">Allt är frivilligt. Fyll i det du vill — det visas på husets sida och gör den värd att besöka.</div>
      ${FAKTA_GRUPPER.map((g, n) => `
        <details class="fakta-details" ${n === 0 || ifyllda(g) ? "open" : ""}>
          <summary>${g.rubrik}${ifyllda(g) ? `<span>${ifyllda(g)} ifyllda</span>` : ""}</summary>
          <div class="fakta-grid">${g.falt.map(falt).join("")}</div>
        </details>`).join("")}
    </div>`;
}

// Kopplar knapparna i formuläret. Anropas efter varje omritning.
function kopplaFaktaFormular() {
  const form = document.getElementById("faktaForm");
  if (!form) return;
  form.querySelectorAll(".fakta-chip").forEach(b => b.onclick = () => {
    const pa = b.getAttribute("aria-pressed") !== "true";
    if (b.dataset.flera !== "1") {
      form.querySelectorAll(`.fakta-chip[data-k="${b.dataset.k}"]`).forEach(x => x.setAttribute("aria-pressed", "false"));
    }
    b.setAttribute("aria-pressed", pa ? "true" : "false");
  });
  form.querySelectorAll(".fakta-janej").forEach(b => b.onclick = () =>
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"));
}

// Läser formuläret till det format servern tar emot.
function samlaFakta() {
  const form = document.getElementById("faktaForm");
  if (!form) return null;
  const ut = {};
  form.querySelectorAll("input[data-k]").forEach(i => {
    // Tillåter "38 000", "9,8" och "38 000 kr".
    const v = String(i.value).replace(/[\s\u00a0]|kr|m²|kwp|kwh/gi, "").replace(",", ".");
    if (v === "") return;
    if (isNaN(Number(v))) throw new Error(`Skriv en siffra i fältet ${i.closest(".fakta-falt")?.innerText.split("\n")[0].trim() || ""}.`);
    ut[i.dataset.k] = Number(v);
  });
  FAKTA_GRUPPER.forEach(g => g.falt.forEach(f => {
    if (f.typ === "ett") {
      const b = form.querySelector(`.fakta-chip[data-k="${f.k}"][aria-pressed="true"]`);
      if (b) ut[f.k] = b.dataset.v;
    } else if (f.typ === "flera") {
      const v = [...form.querySelectorAll(`.fakta-chip[data-k="${f.k}"][aria-pressed="true"]`)].map(b => b.dataset.v);
      if (v.length) ut[f.k] = v;
    } else if (f.typ === "janej") {
      const pa = form.querySelector(`.fakta-janej[data-k="${f.k}"]`)?.getAttribute("aria-pressed") === "true";
      if (pa) ut[f.k] = true;
      else if (f.detalj) delete ut[f.detalj.k];   // ingen effekt utan solceller
    }
  }));
  return ut;
}

// =========================
// HUSETS SIDA (14 nov 2026)
// =========================
// En egen sida för hus där ägaren finns på ifound: ägarens bilder och text,
// önskepris, hur många som gillat, och "Skriv till ägaren" som huvudknapp.
// Det är husets sida, inte ägarens — ägaren visas aldrig med namn.
//
// Ligger som ett lager ovanpå kartan, så att "Tillbaka till kartan" landar
// exakt där man var. Öppnas från panelen ("Besök husets sida") och från
// popupen på en röd nål.

const HUS_FALLBILD = `<svg width="56" height="68" viewBox="0 0 64 78" fill="none" aria-hidden="true"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="#fff"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="#fff"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>`;

let _husObserver = null;

function openHusSida(pid, name, feature) {
  pid = String(pid);
  const f = feature || { properties: { fastighet_id: pid, fastighet: name }, _pid: pid };
  window._husSida = { pid, name: name || pid, feature: f };

  // Hämta det som saknas; sidan ritas om en gång när svaren kommit.
  const vantar = [];
  if (!_gillandeHamtat.has(pid)) { _gillandeHamtat.add(pid); vantar.push(hamtaGillanden([pid])); }
  if (!_intresseHamtat.has(pid)) { _intresseHamtat.add(pid); vantar.push(hamtaIntressen([pid])); }
  if (AGARE[pid] === undefined && !_agareHamtat.has(pid)) { _agareHamtat.add(pid); vantar.push(hamtaAgare([pid])); }
  if (!_bostadHamtad.has(pid)) vantar.push(hamtaBostad(pid));
  if (vantar.length) Promise.allSettled(vantar).then(() => { if (window._husSida?.pid === pid) ritaHusSida(); });

  // Efter "Skriv till ägaren" stängs intresserutan — då ska siffrorna
  // och knappen på husets sida stämma.
  if (!_husObserver) {
    _husObserver = new MutationObserver(muts => {
      for (const m of muts) for (const n of m.removedNodes) {
        if (n.id === "interest-modal-overlay" && window._husSida) ritaHusSida();
      }
    });
    _husObserver.observe(document.body, { childList: true });
  }
  ritaHusSida();
}

function closeHusSida() {
  window._husSida = null;
  document.getElementById("husSida")?.remove();
  document.body.style.overflow = "";
}

function ritaHusSida() {
  const h = window._husSida;
  if (!h) return;
  const { pid, name, feature } = h;
  const st = loadState();
  const ag = AGARE[pid] || null;
  const bo = BOSTAD[pid] || null;
  const egen = st.ownerParcelId === pid;
  const g = GILLANDE[pid], i = INTRESSE[pid];
  const likes = g ? g.antal : 0, intr = i ? i.antal : 0;
  const jagGillar = g ? g.jag : !!st.myLikes?.[pid];
  const jagIntresse = !!st.myInterests?.[pid];
  const esc = x => escapeHtmlBasic(String(x ?? ""));
  const bilder = bo?.bilder || [];
  const adress = st.parcelAddresses?.[pid] || "";
  const typ = getKnownType(pid) || "";
  const area = getParcelMeta(feature).area || st.parcelMeta?.[pid]?.area || "";
  const pris = egen
    ? (MITT_AGARSKAP?.onskepris_synligt ? MITT_AGARSKAP.onskepris : null)
    : ag?.onskepris || null;
  const fakta = [adress, typ, area ? `${Number(area).toLocaleString("sv-SE")} m²` : ""].filter(Boolean).join(" · ");

  // Huvudbilden bär sidan: namnet och adressen ligger ovanpå den, som en
  // välkomstskylt. Fler bilder ligger som en rad under.
  const hero = `
    <div class="hus-hero ${bilder.length ? "" : "hus-hero-tom"}">
      ${bilder.length
        ? `<img src="${bildUrl(bilder[0])}" alt="${esc(name)}" onclick="visaBild('${bildUrl(bilder[0])}')" />`
        : `<div class="hus-hero-symbol">${HUS_FALLBILD}</div>`}
      <div class="hus-hero-text">
        <div class="hus-etikett">${egen ? "Så ser andra ditt hus" : "Välkommen till"}</div>
        <h1 class="hus-namn">${esc(name)}</h1>
        ${fakta ? `<div class="hus-fakta">${esc(fakta)}</div>` : ""}
      </div>
    </div>
    ${bilder.length > 1 ? `
    <div class="hus-tumnaglar">
      ${bilder.slice(1, 3).map((b, n) => `<img src="${bildUrl(b)}" alt="Bild ${n + 2} på ${esc(name)}" onclick="visaBild('${bildUrl(b)}')" />`).join("")}
    </div>` : ""}
    ${!bilder.length ? `<div class="hus-inga-bilder">${egen ? "Lägg upp bilder på Min sida, så ser de som gillar huset dem här." : "Ägaren har inte lagt upp bilder än."}</div>` : ""}`;

  const fomo = likes > 0
    ? `<strong>${likes} ${likes === 1 ? "person har" : "personer har"} gillat huset</strong>${intr > 0 ? `<span>${intr} har visat intresse</span>` : ""}`
    : `<strong>Ingen har gillat huset än</strong><span>${egen ? "Du får se det här när någon gör det." : "Bli först — ägaren ser när någon gillar."}</span>`;

  const el = document.getElementById("husSida") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "husSida" }));
  el.className = "hus-sida";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", `Husets sida, ${name}`);
  document.body.style.overflow = "hidden";
  el.innerHTML = `
    <div class="hus-topp">
      <button class="hus-tillbaka" id="husTillbaka"><i class="ti ti-arrow-left" aria-hidden="true"></i> Tillbaka till kartan</button>
    </div>
    ${hero}
    <div class="hus-inner">
      <div class="hus-fomo"><i class="ti ti-heart-filled" aria-hidden="true"></i><div>${fomo}</div></div>

      ${pris ? `
      <div class="hus-pris">
        <div class="hus-pris-etikett"><i class="ti ti-tag" aria-hidden="true"></i> Ägarens önskepris</div>
        <div class="hus-pris-belopp">${Number(pris).toLocaleString("sv-SE")} kr</div>
        <div class="hus-pris-not">Huset är inte till salu — men ägaren har angett vad hen skulle kunna tänka sig.</div>
      </div>` : ""}

      <div class="hus-berattar ${!bo?.rubrik && !bo?.beskrivning ? "hus-berattar-tom" : ""}">
        <div class="hus-berattar-huvud">
          <span class="hus-berattar-ikon"><i class="ti ti-home-heart" aria-hidden="true"></i></span>
          <div><strong>Ägaren berättar</strong><span>Ägaren finns på ifound</span></div>
        </div>
        ${bo?.rubrik ? `<h2>${esc(bo.rubrik)}</h2>` : ""}
        ${bo?.beskrivning ? `<p>${esc(bo.beskrivning)}</p>` : ""}
        ${!bo?.rubrik && !bo?.beskrivning ? `<p class="hus-tom">${egen
          ? "Du har inte skrivit något om huset än. Berätta vad som gör det speciellt — gör det på Min sida."
          : "Ägaren har inte skrivit något här än, men ser när någon gillar huset eller skriver."}</p>` : ""}
      </div>

      ${faktaVisningHtml(bo?.fakta) || (egen ? `<div class="hus-fakta-sektion"><h2 class="hus-sektion-rubrik">Fakta om huset</h2><p class="hus-tom">Fyll i byggår, uppvärmning, trädgård med mera på Min sida, så ser besökarna det här.</p></div>` : "")}

      ${egen ? `
      <div class="hus-knappar">
        <button class="btn-primary hus-stor" onclick="closeHusSida(); navigate('dashboard')"><i class="ti ti-pencil" aria-hidden="true"></i> Ändra på Min sida</button>
      </div>` : `
      <div class="hus-knappar">
        <button class="btn-primary hus-stor" id="husSkriv"><i class="ti ti-message" aria-hidden="true"></i> ${jagIntresse ? "Skriv till ägaren igen" : "Skriv till ägaren"}</button>
        <button class="btn-ghost hus-stor ${jagGillar ? "hus-gillad" : ""}" id="husGilla"><i class="ti ${jagGillar ? "ti-heart-filled" : "ti-heart"}" aria-hidden="true"></i> ${jagGillar ? "Gillad" : "Gilla huset"}</button>
      </div>
      <div class="hus-trygg"><i class="ti ti-shield-check" aria-hidden="true"></i> Ägaren ser bara ditt användarnamn, och bara om du skriver. Betala aldrig handpenning eller deposition innan du träffat ägaren och sett kontraktet.</div>
      <div class="hus-lankar">
        ${bo ? `<button id="husAnmalInnehall">Anmäl innehållet</button>` : ""}
        <button id="husMittHus">Det här är mitt hus — anmäl</button>
      </div>`}
    </div>`;

  el.querySelector("#husTillbaka").onclick = () => closeHusSida();
  const skriv = el.querySelector("#husSkriv");
  if (skriv) skriv.onclick = () => openInterestModal(feature, pid, name);
  const gilla = el.querySelector("#husGilla");
  if (gilla) gilla.onclick = async () => {
    const pa = !jagGillar;
    gilla.disabled = true;
    let antal;
    try { antal = await skickaGillande(pid, pa); }
    catch (e) { gilla.disabled = false; toast("Kunde inte spara gillningen just nu. Försök igen."); return; }
    GILLANDE[pid] = { antal, jag: pa };
    MINA_GILLANDEN = null; _minaGillandenGen++;
    const s = loadState();
    s.myLikes = s.myLikes || {}; s.parcelNames = s.parcelNames || {}; s.parcelNames[pid] = name;
    if (pa) s.myLikes[pid] = true; else delete s.myLikes[pid];
    saveState(s);
    ritaHusSida();
    if (pa) efterGillande(name); else toast("Gillning borttagen.");
    if (window._panelPid === pid && window._currentPanelFeature) { try { redrawLayer(); renderParcelPanel(window._currentPanelFeature); } catch {} }
  };
  const ai = el.querySelector("#husAnmalInnehall");
  if (ai && bo) ai.onclick = async () => { await anmalInnehall(pid, bo.agarskap_id, name); ritaHusSida(); };
  const mh = el.querySelector("#husMittHus");
  if (mh) mh.onclick = async () => { await anmalAgarskap(pid, name); ritaHusSida(); };
}

function bostadBlockHtml(pid, name, bo, isOwner) {
  if (!bo) return "";
  const bilder = bo.bilder || [];
  const esc = s => escapeHtmlBasic(String(s || ""));
  return `
    <div class="bostad-block" style="margin:10px 0 4px;padding:12px 14px;background:#fff;border:1px solid var(--hairline);border-radius:16px;">
      <div style="font-size:10.5px;font-weight:500;color:var(--ink-muted);margin-bottom:6px;">Ägaren berättar</div>
      ${bo.rubrik ? `<div style="font-family:var(--font-display);font-size:15px;font-weight:500;color:var(--ink);line-height:1.3;margin-bottom:6px;">${esc(bo.rubrik)}</div>` : ""}
      ${bo.beskrivning ? `<div class="bostad-text" style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;white-space:pre-wrap;">${esc(bo.beskrivning)}</div>` : ""}
      ${faktaSammanfattning(bo.fakta) ? `<div style="font-size:12.5px;font-weight:500;color:var(--ink);margin-top:8px;">${esc(faktaSammanfattning(bo.fakta))}</div>` : ""}
      ${bilder.length ? `
      <div class="bostad-bilder" style="display:grid;grid-template-columns:repeat(${Math.min(bilder.length, 3)},1fr);gap:6px;margin-top:10px;">
        ${bilder.map(s => `<img src="${bildUrl(s)}" alt="" loading="lazy" onclick="visaBild('${bildUrl(s)}')" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;cursor:zoom-in;display:block;" />`).join("")}
      </div>` : ""}
      ${!isOwner ? `<button class="btn-primary" style="width:100%;margin-top:12px;" onclick="openHusSida('${String(pid).replace(/[^A-Za-z0-9-]/g, "")}', '${String(name).replace(/['"\\<>]/g, "")}', window._currentPanelFeature)"><i class="ti ti-home" aria-hidden="true"></i> Besök husets sida</button>` : ""}
      <div style="text-align:right;margin-top:8px;">
        ${isOwner
          ? `<button onclick="navigate('dashboard')" style="background:none;border:none;padding:2px;font-size:11px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);text-decoration:underline;">Ändra på Min sida</button>`
          : `<button id="anmalInnehallBtn" style="background:none;border:none;padding:2px;font-size:11px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);text-decoration:underline;">Anmäl innehållet</button>`}
      </div>
    </div>`;
}

async function hamtaAdminAgarskap() {
  try {
    const [{ data, error }, anm] = await Promise.all([
      sbKlient().rpc("admin_agarskap"),
      sbKlient().rpc("admin_anmalningar"),
    ]);
    if (error) throw error;
    ADMIN_AGARSKAP = Array.isArray(data) ? data : [];
    ADMIN_ANMALNINGAR = anm?.error ? [] : (Array.isArray(anm?.data) ? anm.data : []);
    _adminAgarskapFel = false;
  } catch (e) {
    console.warn("Kunde inte hämta ansökningar:", e?.message);
    _adminAgarskapFel = true;
  }
}

function getCurrentUser() {
  const s = loadSession();
  if (!s?.email) return null;
  const lokal = loadUsers()[s.email] || {};
  if (!KONTO) return lokal;   // mäklardemon
  return { ...lokal, email: KONTO.email, name: KONTO.namn || lokal.name || KONTO.email.split("@")[0] };
}

function saveCurrentUser(u) {
  const s = loadSession();
  if (!s?.email) return;
  const users = loadUsers();
  const { password, ...utanLosen } = u || {};
  users[s.email] = utanLosen;
  saveUsers(users);
}

// Bostadsprofilen kommer från servern (MIN_BOSTAD). images är adresser.
// Den gamla lokala profilen (user.homeProfile) läses bara av lokalBostad(),
// för att erbjuda flytt av text och bilder som sparats före 27 oktober.
function getHomeProfile(user) {
  const m = MIN_BOSTAD;
  if (!m || m.fel) return { title: "", description: "", images: [], bilder: [] };
  return {
    title: m.rubrik || "", description: m.beskrivning || "",
    images: (m.bilder || []).map(b => bildUrl(b.sokvag)),
    bilder: m.bilder || [],
  };
}
function lokalBostad(user) {
  const h = user?.homeProfile || {};
  return {
    title: h.title || "", description: h.description || "",
    images: (h.images || []).filter(x => typeof x === "string" && x.startsWith("data:image/")),
  };
}

function createDefaultState() {
  return { ownerParcelId: null, likes: {}, interests: {}, myLikes: {}, myInterests: {}, parcelNames: {} };
}

function loadState()     { return safeJsonParse(localStorage.getItem(LS_STATE), createDefaultState()) || createDefaultState(); }
function saveState(s)    { localStorage.setItem(LS_STATE, JSON.stringify(s)); }

// =========================
// MIN SIDA — profil, roll och onboarding
// Rollen formar vad som lyfts fram, men låser aldrig funktioner: en som sökte
// bostad kan ärva ett hus nästa år, och då ska allt finnas kvar.
// =========================
function getProfile() {
  const s = loadState();
  return s.profile || (s.profile = {});
}
function saveProfile(patch) {
  const s = loadState();
  s.profile = Object.assign({}, s.profile, patch);
  saveState(s);
  return s.profile;
}

const ROLES = {
  curious: { label: "Mest nyfiken", icon: "ti-map-search",
             blurb: "Jag tittar på hus, kanske ett jag gått förbi." },
  owner:   { label: "Jag äger ett hus", icon: "ti-home-heart",
             blurb: "Jag vill se vad folk tycker om min fastighet." },
  seeker:  { label: "Jag söker bostad", icon: "ti-search",
             blurb: "Jag letar och vill bevaka hus och områden." },
};

// Vilka steg som visas på Min sida beror på rollen. Alla steg går att skjuta upp.
function onboardingSteps(role) {
  const common = [
    { id: "role", label: "Välj din roll", icon: "ti-user-check",
      done: !!getProfile().role, always: true,
      desc: "Vi anpassar Min sida efter varför du är här. Går att ändra när som helst." },
    { id: "notify", label: "Aviseringar", icon: "ti-bell",
      done: getProfile().notify !== undefined,
      desc: "Välj om du vill ha e-post när något händer. E-postnotiser kommer senare — tills vidare syns allt nytt på Min sida." },
  ];
  const owner = [
    { id: "claim", label: "Koppla din fastighet", icon: "ti-home-check",
      done: !!loadState().ownerParcelId,
      desc: "Sök upp din fastighet på kartan och claima den. Då ser du vilka som visat intresse." },
    { id: "wish", label: "Sätt ett önskepris", icon: "ti-tag",
      done: !!(loadState().wishPrices || {})[loadState().ownerParcelId],
      desc: "Ange vad du skulle kunna tänka dig att sälja för — även om huset inte är till salu." },
    { id: "photo", label: "Lägg till en bild", icon: "ti-camera",
      done: !!(getHomeProfile(getCurrentUser())?.images || []).length,
      desc: "Visa upp ditt hem för den som är nyfiken." },
  ];
  const seeker = [
    // watchedAreas är en kopia av serverns lista (mina_bevakningar).
    { id: "area", label: "Bevaka ett område", icon: "ti-map-pin",
      done: !!(getProfile().watchedAreas || []).length,
      desc: "Rita ett område på kartan och se vad som händer där." },
    { id: "likes", label: "Gilla ditt första hus", icon: "ti-heart",
      done: Object.keys(loadState().myLikes || {}).length > 0,
      desc: "Spara husen du fastnar för så hittar du tillbaka till dem." },
  ];
  if (role === "owner")  return [...common, ...owner];
  if (role === "seeker") return [...common, ...seeker];
  return [...common, { id: "explore", label: "Utforska kartan", icon: "ti-map-2",
      done: Object.keys(loadState().myLikes || {}).length > 0,
      desc: "Klicka runt bland fastigheterna och gilla det du gillar." }];
}

// Rollen ligger på kontot (profil.roll). Den lokala kopian i profile.role
// läses synkront av vyerna. undefined = profilen gick inte att läsa: rör
// ingenting. En roll som bara finns lokalt (vald före 27 okt) flyttas upp.
function speglaRoll(serverRoll) {
  if (serverRoll === undefined) return;
  const lokal = getProfile().role || null;
  if (serverRoll) {
    if (lokal !== serverRoll) saveProfile({ role: serverRoll });
  } else if (lokal && ROLES[lokal]) {
    sparaRollPaServern(lokal);
  }
}

async function sparaRollPaServern(role) {
  if (!KONTO) return;
  try {
    const { error } = await sbKlient().from("profil").update({ roll: role }).eq("id", KONTO.id);
    if (error) throw error;
  } catch (e) { console.warn("Kunde inte spara rollen:", e?.message); }
}

function setRole(role) {
  saveProfile({ role });
  sparaRollPaServern(role);
  toast(`Min sida är nu anpassad för dig som ${ROLES[role].label.toLowerCase()}.`);
  closeWelcomeFlow();
  if (currentView === "dashboard" || currentView === "welcomeflow") { currentView = "dashboard"; render(); }
}

function skipWelcome() {
  saveProfile({ welcomeSkipped: true });
  closeWelcomeFlow();
  currentView = "dashboard"; render();
}

function closeWelcomeFlow() {
  const el = document.getElementById("welcome-flow-overlay");
  if (el) el.remove();
}

// Visas första gången en inloggad användare når Min sida utan att ha valt roll.
function maybeShowWelcomeFlow() {
  const p = getProfile();
  if (p.role || p.welcomeSkipped) return;
  if (document.getElementById("welcome-flow-overlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "welcome-flow-overlay";
  overlay.className = "wf-overlay";
  overlay.innerHTML = `
    <div class="wf-card">
      <div class="wf-eyebrow">Välkommen till ifound</div>
      <h2 class="wf-title">Vad för dig hit?</h2>
      <p class="wf-sub">Vi anpassar din sida efter svaret. Du kan ändra det när som helst — och hoppa över nu om du vill.</p>
      <div class="wf-roles">
        ${Object.entries(ROLES).map(([key, r]) => `
          <button class="wf-role" onclick="setRole('${key}')">
            <span class="wf-role-icon"><i class="ti ${r.icon}"></i></span>
            <span class="wf-role-text">
              <strong>${r.label}</strong>
              <em>${r.blurb}</em>
            </span>
            <i class="ti ti-arrow-right wf-role-arrow"></i>
          </button>
        `).join("")}
      </div>
      <button class="wf-skip" onclick="skipWelcome()">Hoppa över för nu</button>
    </div>`;
  document.body.appendChild(overlay);
}
function loadSavedMapMode() { return localStorage.getItem(LS_MAP_MODE) || "visitor"; }
function saveMapMode(m)  { localStorage.setItem(LS_MAP_MODE, m); }

// =========================
// App globals
// =========================
const app = document.getElementById("app");
let currentView = "welcome";
let map = null;
let parcelsLayer = null;
let lastGeoJson = null;
let baseLayers = {};
let currentBase = "satellite";
let locateMarker = null;

// =========================
// Router
// =========================
function navigate(view) { if (window._husSida) closeHusSida(); currentView = view; render(); }

// =========================
// Geo helpers
// =========================
function getParcelId(feature) {
  // Panelen byggs ibland om från en konstgjord feature som bara bär namn och
  // pid (efter att ett intresse sparats). Utan den här raden fick den
  // beteckningen som identitet — och visade då 0 intresserade direkt efter
  // att man själv markerat intresse.
  if (feature?._pid) return String(feature._pid);
  const p = feature?.properties || {};
  // Fastighetens identitet är fastighet_id (Lantmäteriets registerenhets-
  // referens). Beteckningen duger inte: den ändras vid avstyckning. Polygonens
  // egen objektidentitet duger inte heller: den ändras när gränsen ritas om.
  // Gillanden, intressen och önskepriser ska överleva båda.
  //
  // Gamla helsingborg_centrum.geojson saknar fältet helt och faller igenom
  // till nyckellistan nedan, precis som förut.
  if (p.fastighet_id) {
    const pid = String(p.fastighet_id);
    rememberParcelLabel(pid, p.beteckning || p.fastighetsbeteckning);
    if (p.typ) PARCEL_TYPES[pid] = String(p.typ);
    return pid;
  }
  const keys = ["fastighetsbeteckning","FASTIGHET","fastighet","beteckning","objektid","OBJECTID","id","ID","uuid","UUID"];
  for (const k of keys) if (p[k]) return String(p[k]);
  try { return "anon-" + JSON.stringify(feature?.geometry?.coordinates).slice(0, 40); }
  catch { return "anon-" + Math.random().toString(16).slice(2); }
}

// =========================
// ÖVERSÄTTNING fastighet_id → beteckning
//
// types.json och ownership.json är nycklade på beteckning ("MUSEET 1"), inte
// på fastighetens id. Så länge id:t VAR beteckningen märktes det inte. Med
// riktiga id:n från API:et ger varje uppslag "Okänd" utan den här bron.
//
// Registret fylls när features passerar getParcelId, och hydreras en gång per
// session ur state.parcelNames så att uppslag efter omladdning fungerar.
// =========================
const PARCEL_LABELS = Object.create(null);
let _labelsHydrated = false;

// Fastighetstyp från API:et, härledd ur Lantmäteriets byggnadsdata. Ersätter
// types.json, som bara täcker Helsingborgs centrum och dessutom är nycklad på
// beteckning — och beteckningar är INTE unika i Skåne ("STAREN 7" finns i
// sjutton kommuner). Registret nycklas på fastighet_id.
const PARCEL_TYPES = Object.create(null);

function rememberParcelLabel(pid, label) {
  if (!pid || !label) return;
  PARCEL_LABELS[pid] = String(label);
}

// state.parcelNames läses EN gång, inte en gång per fastighet och rendering.
// Med ett par tusen fastigheter i vyn blev det annars tusentals JSON.parse
// per kartvy, eftersom loadState parsar hela localStorage-posten.
function hydrateParcelLabels(st) {
  if (_labelsHydrated) return;
  _labelsHydrated = true;
  try {
    const names = (st || loadState()).parcelNames || {};
    for (const [k, v] of Object.entries(names)) if (!PARCEL_LABELS[k]) PARCEL_LABELS[k] = v;
  } catch {}
}

function parcelLabel(pid, st) {
  if (!pid) return "";
  if (!_labelsHydrated) hydrateParcelLabels(st);
  return PARCEL_LABELS[pid] || pid;   // gamla data: pid ÄR beteckningen
}

function prettyName(feature) {
  const p = feature?.properties || {};
  return p.fastighetsbeteckning || p.FASTIGHET || p.fastighet || p.beteckning || "Vald fastighet";
}

function getPropertyValue(obj, keys) {
  for (const k of keys) { const v = obj?.[k]; if (v !== undefined && v !== null && v !== "") return v; }
  return null;
}

function formatValue(v) {
  if (v === null || v === undefined || v === "") return "–";
  if (typeof v === "number") return new Intl.NumberFormat("sv-SE").format(v);
  return String(v);
}

function getParcelMeta(feature) {
  const p = feature?.properties || {};
  return {
    beteckning: prettyName(feature),
    area: getPropertyValue(p, ["area","AREA","areal","AREAL","shape_area","SHAPE_Area"]) || null,
    typ:  getPropertyValue(p, ["typ","TYPE","fastighetstyp","FASTIGHETSTYP","markslag","MARKSLAG"]) || null,
    objektid: getPropertyValue(p, ["objektid","OBJECTID","id","ID","uuid","UUID"]) || null,
  };
}

function rememberParcelName(parcelId, name) {
  const state = loadState();
  state.parcelNames = state.parcelNames || {};
  state.parcelNames[parcelId] = name;
  saveState(state);
  rememberParcelLabel(parcelId, name);   // registret får aldrig hamna efter state
}

// Areal och läge sparas när användaren är på fastigheten, inte när listan
// visas. Sparade objekt-vyn har inget geojson-lager laddat — går man dit
// direkt efter inloggning finns kartdatan helt enkelt inte, och då hade
// korten stått tomma på allt utom beteckningen.
function rememberParcelMeta(parcelId, meta) {
  if (!parcelId || !meta) return;
  const state = loadState();
  state.parcelMeta = state.parcelMeta || {};
  const prev = state.parcelMeta[parcelId] || {};
  state.parcelMeta[parcelId] = {
    area: meta.area ?? prev.area ?? null,
    lat:  meta.lat  ?? prev.lat  ?? null,
    lon:  meta.lon  ?? prev.lon  ?? null,
  };
  saveState(state);
}

// Adressuppslag mot Nominatim, ett i taget och sparat för gott.
// Nominatims användarvillkor tillåter högst en förfrågan per sekund, så
// kön är avsiktligt långsam. Adressen ändras aldrig, alltså räcker det att
// hämta den en gång per fastighet.
let _addrQueue = [], _addrBusy = false;

// Lantmäteriets adress för en fastighet. Egen data slår Nominatim: rätt
// officiell adress i stället för närmaste väg, och inget anrop till en
// tjänst med en förfrågan per sekund som tak.
async function hamtaAdressFranServern(pid) {
  const res = await fetch(`${API_BASE_URL}/rest/v1/rpc/adress_for_fastighet`, {
    method: "POST",
    headers: { "apikey": API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ fid: String(pid) }),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const rad = await res.json();
  if (!rad?.adress) return null;
  // Flera portar på samma fastighet: visa den första och antyd resten.
  return rad.antal > 1 ? `${rad.adress} m.fl.` : rad.adress;
}

function sparaAdress(parcelId, adress, onDone) {
  const st = loadState();
  st.parcelAddresses = st.parcelAddresses || {};
  st.parcelAddresses[parcelId] = adress;
  saveState(st);
  onDone?.(parcelId, adress);
}

async function queueAddressLookup(parcelId, lat, lon, onDone) {
  if (!parcelId) return;
  const state = loadState();
  if (state.parcelAddresses?.[parcelId] !== undefined) return;  // redan hämtad, även om den blev null

  // Fastigheter från API:et har ett UUID som id. För dem är vår egen data
  // facit — saknas adress där är fastigheten obebyggd, och då ska Nominatim
  // inte få gissa fram närmaste gata.
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(parcelId))) {
    try {
      sparaAdress(parcelId, await hamtaAdressFranServern(parcelId), onDone);
      return;
    } catch (err) {
      console.info("[ifound] Adress från egen server misslyckades:", err.message);
    }
  }

  if (lat == null || lon == null) return;
  if (_addrQueue.some(q => q.parcelId === parcelId)) return;
  _addrQueue.push({ parcelId, lat, lon, onDone });
  drainAddressQueue();
}

async function drainAddressQueue() {
  if (_addrBusy || !_addrQueue.length) return;
  _addrBusy = true;
  const job = _addrQueue.shift();
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${job.lat}&lon=${job.lon}&format=json&zoom=18&accept-language=sv`
    );
    const data = await res.json();
    const a = data?.address || {};
    const street = [a.road, a.house_number].filter(Boolean).join(" ");
    const place = a.city || a.town || a.village || a.suburb || null;
    const addr = [street || null, place].filter(Boolean).join(", ") || null;

    const st = loadState();
    st.parcelAddresses = st.parcelAddresses || {};
    st.parcelAddresses[job.parcelId] = addr;
    saveState(st);
    job.onDone?.(job.parcelId, addr);
  } catch (err) {
    // Misslyckat uppslag sparas INTE — då kan det försökas igen nästa gång.
    console.info("[ifound] Adressuppslag misslyckades:", err.message);
  }
  setTimeout(() => { _addrBusy = false; drainAddressQueue(); }, 1100);
}

// =========================
// Reprojection
// =========================
proj4.defs("EPSG:3006","+proj=utm +zone=33 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs");

function looksLikeSweref(c) {
  if (!Array.isArray(c) || c.length < 2) return false;
  const [x, y] = c;
  return typeof x === "number" && typeof y === "number" && x > 100000 && x < 1000000 && y > 5000000 && y < 8000000;
}

function findFirstPoint(coords) {
  if (!Array.isArray(coords)) return null;
  if (typeof coords[0] === "number" && typeof coords[1] === "number") return coords;
  for (const item of coords) { const f = findFirstPoint(item); if (f) return f; }
  return null;
}

function reprojectCoords(coords) {
  if (!Array.isArray(coords)) return coords;
  if (typeof coords[0] === "number" && typeof coords[1] === "number") {
    if (looksLikeSweref(coords)) { const [lon, lat] = proj4("EPSG:3006","WGS84",coords); return [lon, lat]; }
    return coords;
  }
  return coords.map(reprojectCoords);
}

function reprojectGeoJsonIfNeeded(geojson) {
  let sample = null;
  for (const f of geojson.features || []) { const c = f.geometry?.coordinates; if (c) { sample = findFirstPoint(c); break; } }
  if (!sample || !looksLikeSweref(sample)) return geojson;
  toast("Konverterar SWEREF → WGS84…");
  const cloned = JSON.parse(JSON.stringify(geojson));
  for (const f of cloned.features || []) { if (f.geometry?.coordinates) f.geometry.coordinates = reprojectCoords(f.geometry.coordinates); }
  return cloned;
}

// =========================
// Map
// =========================
function ensureMapMounted() {
  // If map exists but its container is no longer in the DOM, destroy and reinit
  if (map) {
    try {
      const container = map.getContainer();
      if (!document.body.contains(container)) {
        map.remove();
        map = null;
      }
    } catch {
      map = null;
    }
  }
  if (map) return;

  // leaflet-draw 1.0.4 kraschar när rektangel ritas (L.GeometryUtil.readableArea
  // anropar type-fel internt). Wrappa funktionen en gång så den aldrig kastar —
  // annars når CREATED-eventet aldrig fram och intressepanelen öppnas inte.
  if (L.GeometryUtil && L.GeometryUtil.readableArea && !L.GeometryUtil._readableAreaPatched) {
    const _origReadableArea = L.GeometryUtil.readableArea;
    L.GeometryUtil.readableArea = function () {
      try { return _origReadableArea.apply(this, arguments); }
      catch (e) { return ""; }
    };
    L.GeometryUtil._readableAreaPatched = true;
  }

  const svgRenderer = L.svg({ padding: 0.5 });
  map = L.map("map", { zoomControl: true, renderer: svgRenderer }).setView([56.0465, 12.6945], 13);

  // Förklassa byggnadstyper i vyn när kartan stannar (debounce så vi inte spammar Overpass)
  let _prefetchDebounce = null;
  map.on("moveend", () => {
    clearTimeout(_prefetchDebounce);
    _prefetchDebounce = setTimeout(prefetchBuildingTypesInView, 1200);
  });

  // Zoomtrösklarna utvärderas vid varje zoomsteg och en gång vid start.
  map.on("zoomend", applyZoomVisibility);
  applyZoomVisibility();

  // Fastigheterna hämtas för den vy man tittar på, när kartan stannat.
  map.on("moveend", scheduleParcelLoad);
  map.on("moveend", scheduleLabelLoad);
  map.on("moveend", schemalaggAgareIVy);

  // CC BY 4.0 kräver att källan syns i kartan.
  map.attributionControl?.addAttribution("&copy; Lantmäteriet, Fastighetsindelning");

  baseLayers.map = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" });
  // Flygfotot har inga namn. Ort- och gatunamn läggs i ett eget lager ovanpå
  // fastighetsgränserna. Lagret släpper igenom klick, och det följer med
  // flygfotot — Kartvy har redan namnen inbakade.
  if (!map.getPane("labelsPane")) {
    map.createPane("labelsPane");
    const lp = map.getPane("labelsPane");
    lp.style.zIndex = 460;                 // över fastighetsgränserna (450)
    lp.style.pointerEvents = "none";
  }
  baseLayers.satellite = L.layerGroup([
    // maxNativeZoom: Esri saknar bilder på nivå 19 utanför tätort, och Leaflet
    // visar då sin gråa platshållare "Map data not yet available". Med detta
    // hämtas nivå 18 och skalas upp i stället — något mjukare, aldrig grått.
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, maxNativeZoom: 18, attribution: "Tiles &copy; Esri" }),
    // CARTO stängde sin öppna nivå 29 september och lade en vattenstämpel
    // "API KEY REQUIRED" över kartan. Esris namnlager kräver ingen nyckel.
    // Det har ortnamn men inga gatunamn — de kommer när Lantmäteriets
    // ortnamn och belägenhetsadresser serveras från egen server.
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { pane: "labelsPane", maxZoom: 19, attribution: "Etiketter &copy; Esri" }),
  ]);
  if (currentBase === "satellite") {
    baseLayers.satellite.addTo(map);
  } else {
    baseLayers.map.addTo(map);
  }
}

// =========================
// POLYGONSTILAR
// Samlade här för att hovring, klick och fokusmarkering tidigare satte sina
// egna färger inline på fyra ställen. Då skrev den sist körda över de andra,
// och fokusmarkeringen försvann så fort musen passerade fastigheten.
// =========================
const PARCEL_STYLE_BASE        = { color: "rgba(255,255,255,0.75)", weight: 1, fillOpacity: 0.001, fillColor: "#ffffff" };
const PARCEL_STYLE_HOVER       = { color: "#B8233A", weight: 2, fillOpacity: 0.06,  fillColor: "#ffffff" };
const PARCEL_STYLE_CLICK       = { color: "#B8233A", weight: 2, fillOpacity: 0.001, fillColor: "#ffffff" };
const PARCEL_STYLE_FOCUS       = { color: "#D99A3E", weight: 3, fillOpacity: 0.10,  fillColor: "#D99A3E" };
const PARCEL_STYLE_FOCUS_HOVER = { color: "#D99A3E", weight: 4, fillOpacity: 0.18,  fillColor: "#D99A3E" };

function isFocusedLayer(layer) {
  return Array.isArray(window._focusHighlight) && window._focusHighlight.includes(layer);
}

// Tillbaka till rätt viloläge: fokuserad fastighet blir gul igen, övriga vita.
function restoreParcelStyle(layer) {
  try { layer.setStyle(isFocusedLayer(layer) ? PARCEL_STYLE_FOCUS : PARCEL_STYLE_BASE); } catch {}
}

function clearLayer() {
  if (parcelsLayer) { parcelsLayer.remove(); parcelsLayer = null; }
  lastGeoJson = null;
}

// =========================
// ZOOMTRÖSKLAR
//
// Utzoomad är fastighetsgränser meningslösa — de blir en gul soppa, och
// markörerna klumpar ihop sig till en enda hög som inte säger något om VAR
// något ligger. Lantmäteriets egen visningstjänst drar gränsen vid skala
// 1:10 000 av samma skäl, vilket motsvarar ungefär zoom 15.
//
// Lagren byggs som vanligt men kopplas bort från kartan under tröskeln.
// Att bygga om dem vid varje zoomsteg vore dyrt och onödigt.
// =========================
const PARCEL_MIN_ZOOM = 15;   // fastighetsgränser
const MARKER_MIN_ZOOM = 12;   // markörer för anspråkade fastigheter

function applyZoomVisibility() {
  if (!map) return;
  const z = map.getZoom();

  // Kartan byggs om när vyn ritas om. Ett lager som byggts för den gamla
  // kartan saknar sitt fönster (parcelsPane) på den nya — att lägga dit det
  // gav felen appendChild/_removePath och tomma gränser. Rita om i stället.
  if (parcelsLayer && parcelsLayer._builtForMap !== map) {
    console.info("[ifound] Kartan byggdes om — ritar om fastighetslagret för den nya kartan.");
    parcelsLayer = null;
    // skipFocus: en väntande fastighet från Sparade objekt hanteras av
    // autoLoadCentrum, som först flyttar kartan dit. Tas den här blir den
    // förbrukad innan kartan hunnit flytta.
    if (lastGeoJson) addGeoJsonToMap(lastGeoJson, { keepView: true, silent: true, skipFocus: true });
  }

  if (parcelsLayer) {
    const shouldShow = z >= PARCEL_MIN_ZOOM;
    const isShown = map.hasLayer(parcelsLayer);
    if (shouldShow && !isShown) parcelsLayer.addTo(map);
    else if (!shouldShow && isShown) parcelsLayer.remove();
  }

  if (markerLayer) {
    const shouldShow = z >= MARKER_MIN_ZOOM;
    const isShown = map.hasLayer(markerLayer);
    if (shouldShow && !isShown) markerLayer.addTo(map);
    else if (!shouldShow && isShown) markerLayer.remove();
  }

  updateZoomHint(z);
}

// En tom karta utan förklaring ser trasig ut. Säg vad som krävs i stället.
function updateZoomHint(z) {
  let el = document.getElementById("zoomHint");
  const needed = z < PARCEL_MIN_ZOOM;
  if (!needed) { if (el) el.remove(); return; }
  if (!el) {
    const container = document.getElementById("map");
    if (!container) return;
    el = document.createElement("div");
    el.id = "zoomHint";
    el.className = "zoom-hint";
    container.appendChild(el);
  }
  el.textContent = z < MARKER_MIN_ZOOM
    ? "Zooma in för att se fastigheter"
    : "Zooma in ytterligare för att se fastighetsgränser";
}

function redrawLayer() { if (lastGeoJson) addGeoJsonToMap(lastGeoJson, { keepView: true, silent: true }); }

// =========================
// GATU-, PARK- OCH VÄGMARK — ritas men går inte att klicka på
//
// Kommunens gatunät ligger som en fastighet runt kvarteren, och vägar och
// diken är ofta samfälligheter (S:n). Ingen av dem är något man visar
// intresse för, och de lyste upp så fort musen hamnade mellan två tomter.
//
// Gränserna är uppmätta mot hela Skåne 2026-09-22:
//   20+ hål          → gatunät (HÖÖR 52:1 66, GAMLA STADEN 1:1 30).
//                      Gårdar med avstyckade hustomter har 3–15.
//   kompakthet <0,02 → väg, dike eller smalt gatunät. Ingen åker är så smal.
//   1+ hål och <0,05 → litet gatunät i by eller industriområde (MÖRARP 5:11:
//                      1 hål, 0,041). Stickprov 2026-09-22: 8 av 8 var gator,
//                      ibland med grönyta eller odlingsmark — ingen gård.
//                      Gårdar med hål låg på 0,12 och uppåt.
//   0,02–0,05 utan hål → blandat (smala skiften, järnväg) — lämnas klickbart,
//                      hellre en klickbar väg än en gömd gård.
// Kompakthet = 4π·yta/omkrets², 1 för en cirkel, nära 0 för ett nät.
// Bedöms per område, inte per fastighet: ÖDÅKRA 4:4 har ett gatunät och en
// vanlig bit, och den vanliga biten ska gå att klicka på.
// =========================
const PASS_THROUGH_MIN_HOLES = 20;
const PASS_THROUGH_MAX_COMPACTNESS = 0.02;
const PASS_THROUGH_WITH_HOLES_MAX_COMPACTNESS = 0.05;

function isPassThroughArea(geom) {
  const polys = geom?.type === "Polygon" ? [geom.coordinates]
              : geom?.type === "MultiPolygon" ? geom.coordinates : [];
  const first = polys[0]?.[0]?.[0];
  if (!first) return false;
  // Plan approximation i meter kring områdets första punkt. Räcker gott för
  // ett förhållandetal; felet är långt under skillnaden mellan klasserna.
  const kx = 111320 * Math.cos(first[1] * Math.PI / 180), ky = 110540;
  let holes = 0, area = 0, perim = 0;
  for (const poly of polys) {
    holes += Math.max(0, poly.length - 1);
    poly.forEach((ring, idx) => {
      let a = 0;
      for (let i = 0; i < ring.length - 1; i++) {
        const x1 = (ring[i][0] - first[0]) * kx,     y1 = (ring[i][1] - first[1]) * ky;
        const x2 = (ring[i + 1][0] - first[0]) * kx, y2 = (ring[i + 1][1] - first[1]) * ky;
        a += x1 * y2 - x2 * y1;
        perim += Math.hypot(x2 - x1, y2 - y1);
      }
      area += (idx === 0 ? 1 : -1) * Math.abs(a) / 2;
    });
  }
  if (holes >= PASS_THROUGH_MIN_HOLES) return true;
  if (!(perim > 0)) return false;
  const k = (4 * Math.PI * area) / (perim * perim);
  if (k < PASS_THROUGH_MAX_COMPACTNESS) return true;
  return holes >= 1 && k < PASS_THROUGH_WITH_HOLES_MAX_COMPACTNESS;
}

function addGeoJsonToMap(geojson, opts = {}) {
  ensureMapMounted();
  // Lagret byggs om varje gång nya fastigheter hämtats. Den gula
  // fokusmarkeringen pekar på de gamla lagren och hade annars försvunnit
  // vid första panorering — flytta den till de nya.
  const focusedPids = Array.isArray(window._focusHighlight)
    ? [...new Set(window._focusHighlight.map(l => l.feature && getParcelId(l.feature)).filter(Boolean))]
    : [];
  if (parcelsLayer) { parcelsLayer.remove(); parcelsLayer = null; }
  lastGeoJson = geojson;
  setTimeout(prefetchBuildingTypesInView, 1000); // förklassa direkt när lagret laddats

  if (!map.getPane("parcelsPane")) {
    map.createPane("parcelsPane");
    map.getPane("parcelsPane").style.zIndex = 450;
  }

  // Kopplas till kartan av applyZoomVisibility, inte här — annars blinkar
  // lagret fram en kort stund innan tröskeln hinner stänga av det.
  const group = L.layerGroup();

  for (const feature of (geojson.features || [])) {
    const geom = feature?.geometry;
    if (!geom || !['Polygon','MultiPolygon'].includes(geom.type)) continue;

    const polygons = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
    const passThrough = isPassThroughArea(geom);

    for (const poly of polygons) {
      // Ytterkant plus hål. Gatu- och parkmark ligger som ett nät runt
      // kvarteren — utan hålen täckte den fastigheterna och tog deras klick.
      const outer = poly[0].map(p => [p[1], p[0]]);
      if (outer.length < 3) continue;
      const holes = poly.slice(1).map(r => r.map(p => [p[1], p[0]])).filter(r => r.length >= 3);

      const layer = L.polygon(holes.length ? [outer, ...holes] : outer, {
        pane: "parcelsPane",
        color: "rgba(255,255,255,0.75)",
        weight: 1,
        fill: true,
        fillColor: "#ffffff",
        fillOpacity: 0.001,
        smoothFactor: 0,
        interactive: !passThrough,
      });

      // Utan den här raden går det inte att hitta tillbaka till en fastighet
      // i efterhand. feature fångades tidigare bara i klick-closuren, så allt
      // som sökte via layer.feature — zoomToParcel och fokus från Sparade
      // objekt — letade efter en egenskap som var undefined på varje lager.
      layer.feature = feature;

      // Gatu- och vägmark: bara linjen. Inga klick, ingen hovring.
      if (passThrough) { group.addLayer(layer); continue; }

      layer.on('add', function() {
        const el = this.getElement();
        if (el) el.style.pointerEvents = 'all';
      });

      layer.on("click", () => {
        // Ignorera tomtklick under ritläge och strax efter att en form skapats —
        // rektangelns mus-släpp träffar annars tomten och skriver över bekräftelsepanelen.
        if (activeDrawFeature) return;
        if (window._lastDrawCreatedAt && Date.now() - window._lastDrawCreatedAt < 600) return;
        // Bara om man klickar på NÅGON ANNAN fastighet ska fokusmarkeringen släckas.
        if (!isFocusedLayer(layer)) clearFocusHighlight();
        if (!isFocusedLayer(layer)) {
          layer.setStyle(PARCEL_STYLE_CLICK);
          setTimeout(() => restoreParcelStyle(layer), 1000);
        }
        renderParcelPanel(feature);
      });

      layer.on("mouseover", () => {
        map.getContainer().style.cursor = "pointer";
        // Den fokuserade fastigheten behåller sin gula markering vid hovring.
        // Tidigare skrev hovringen över den, så markeringen försvann så fort
        // musen passerade — vilket är precis när man tittar på den.
        layer.setStyle(isFocusedLayer(layer) ? PARCEL_STYLE_FOCUS_HOVER : PARCEL_STYLE_HOVER);
      });

      layer.on("mouseout", () => {
        map.getContainer().style.cursor = "";
        restoreParcelStyle(layer);
      });

      group.addLayer(layer);
    }
  }

  if (focusedPids.length) {
    const again = [];
    group.eachLayer(l => { if (l.feature && focusedPids.includes(getParcelId(l.feature))) again.push(l); });
    window._focusHighlight = again;
    for (const l of again) { try { l.setStyle(PARCEL_STYLE_FOCUS); } catch {} }
  }

  parcelsLayer = group;
  parcelsLayer._builtForMap = map;
  applyZoomVisibility();

  setTimeout(() => {
    const pane = map.getPane("parcelsPane");
    if (pane) {
      pane.querySelectorAll("path.leaflet-interactive").forEach(path => {
        path.style.pointerEvents = "all";
      });
    }
  }, 300);

  try {
    const b = L.geoJSON(geojson).getBounds();
    // Ska en enskild fastighet fokuseras vinner den över inpassningen till
    // hela lagret. Utan spärren zoomades kartan om till hela Helsingborg
    // direkt efter att den flyttats till fastigheten — panel och markering
    // överlevde, men vyn skrevs över, så det såg ut som att inget hände.
    if (b?.isValid() && !opts.keepView && !window._pendingParcelFocus) {
      map.fitBounds(b, { padding: [20,20] });
    }
  } catch {}

  // Efter inpassningen, aldrig före.
  if (!opts.skipFocus) consumePendingParcelFocus();

  if (!opts.silent) toast("Fastighetslager inläst — klicka på en fastighet.");
}

function zoomToParcel(parcelId) {
  if (!parcelsLayer) { toast("Ladda fastighetslagret först."); return; }
  let found = null;
  parcelsLayer.eachLayer((layer) => { if (layer.feature && getParcelId(layer.feature) === parcelId) found = layer; });
  if (!found) { toast("Hittar inte fastigheten i nuvarande lager."); return; }
  try { const b = found.getBounds?.(); if (b?.isValid()) map.fitBounds(b, { padding: [30, 30] }); } catch {}
  renderParcelPanel(found.feature);
}

// Fastigheten som Sparade objekt bad om att få öppnad.
//
// openParcelById satte tidigare _pendingParcelFocus utan att någon läste
// den, så klicket landade på kartan i default-läge. Kroken sitter nu här
// och anropas både när lagret laddats klart och när kartan öppnas med ett
// lager som redan ligger inne.
//
// Fastighetslagret laddas asynkront, så vid ett kallt kartbyte finns
// parcelsLayer ännu inte när vyn ritas. Därför ligger anropet i
// addGeoJsonToMap också — den som kommer sist vinner, och flaggan nollas.
function consumePendingParcelFocus() {
  const pending = window._pendingParcelFocus;
  if (!pending || !parcelsLayer) return;
  window._pendingParcelFocus = null;

  // En MultiPolygon blir flera lager. Samla alla som hör till fastigheten
  // och slå ihop deras utsträckning, annars zoomar vi till en av delarna.
  const hits = [];
  parcelsLayer.eachLayer((layer) => {
    if (layer.feature && getParcelId(layer.feature) === pending.pid) hits.push(layer);
  });

  if (!hits.length) {
    // Kartan har flyttats dit och hämtningen är på väg — vänta på den.
    if (pending.awaitingFetch) { window._pendingParcelFocus = pending; return; }
    toast(`${pending.name || "Fastigheten"} ligger utanför det inlästa området.`);
    return;
  }

  let bounds = null;
  for (const l of hits) {
    try {
      const b = l.getBounds?.();
      if (!b?.isValid()) continue;
      bounds = bounds ? bounds.extend(b) : L.latLngBounds(b.getSouthWest(), b.getNorthEast());
    } catch {}
  }

  // Markera fastigheten så det syns vilken av dem man kom hit för.
  // Ligger kvar tills panelen stängs eller något annat klickas, till
  // skillnad från klickblinken som försvinner efter en sekund.
  window._focusHighlight = hits;
  for (const l of hits) {
    try { l.setStyle(PARCEL_STYLE_FOCUS); } catch {}
  }

  renderParcelPanel(hits[0].feature);
  if (bounds) flyToParcelBounds(bounds);
}

// Placera fastigheten maximalt inzoomad och synlig bredvid panelen.
//
// fitBounds duger inte här av två skäl. Den zoomar bara så nära att hela
// fastigheten ryms, vilket för en stor tomt blir långt ifrån maximalt. Och
// den räknar mot kartbehållarens storlek, som inte är satt än när vyn precis
// ritats — då blir en padding på 540 px större än behållaren Leaflet tror
// sig ha, och resultatet blir minsta zoom i stället för största.
//
// Därför: vänta tills behållaren har mått, sätt zoom rakt av, och förskjut
// centrum i pixlar så att fastigheten hamnar bredvid panelen i stället för
// bakom den.
function flyToParcelBounds(bounds, attempt = 0) {
  if (!map) return;
  const el = map.getContainer();

  // Behållaren saknar storlek strax efter render. Vänta och försök igen.
  if ((!el.clientWidth || !el.clientHeight) && attempt < 10) {
    setTimeout(() => flyToParcelBounds(bounds, attempt + 1), 60);
    return;
  }
  map.invalidateSize({ animate: false });

  const z = Math.min(19, map.getMaxZoom() ?? 19);
  const center = bounds.getCenter();
  const narrow = window.matchMedia("(max-width: 640px)").matches;

  // Panelen täcker vänsterkanten på desktop och nederkanten på mobil.
  // Flytta kartans centrum så att fastigheten hamnar mitt i den yta som
  // faktiskt syns. Halva panelmåttet, i pixlar vid den valda zoomnivån.
  const panelW = narrow ? 0 : Math.min(540, Math.round(el.clientWidth * 0.42));
  const panelH = narrow ? Math.min(340, Math.round(el.clientHeight * 0.45)) : 0;

  try {
    const pt = map.project(center, z);
    const shifted = L.point(pt.x - panelW / 2, pt.y + panelH / 2);
    map.setView(map.unproject(shifted, z), z, { animate: true, duration: 0.6 });
    console.log(`[ifound] Fokus: zoom ${z}, behållare ${el.clientWidth}×${el.clientHeight}, panelmotvikt ${panelW || panelH} px.`);
  } catch (err) {
    console.warn("[ifound] Fokusförskjutning misslyckades, centrerar rakt av:", err.message);
    map.setView(center, z);
  }
}

// Släck markeringen när panelen stängs eller en annan fastighet väljs.
function clearFocusHighlight() {
  if (!window._focusHighlight) return;
  const old = window._focusHighlight;
  window._focusHighlight = null;   // nollas FÖRE, annars ger isFocusedLayer fel svar
  for (const l of old) {
    try { l.setStyle(PARCEL_STYLE_BASE); } catch {}
  }
}



// =========================
// UTHYRNING — tillgänglighet och bokningsförfrågan
//
// TVÅ LÄGEN, med avsikt:
//   korttid  — fritidshus, veckor och helger. Ägaren klickar i enskilda dagar.
//   langtid  — bostad med kontrakt. Där finns inga enskilda dagar, bara
//              "ledig från och med", och en dagkalender vore fel verktyg.
//
// FÖRFRÅGAN, INTE BOKNING. Besökaren skickar önskade datum och ett
// meddelande; ägaren svarar utanför tjänsten. ifound tar inte betalning,
// bekräftar ingenting och håller inga avbokningsregler — så fort tjänsten
// gör det blir den en bokningsplattform med allt vad det innebär i moms,
// depositioner och konsumenträtt. Ordvalet i gränssnittet är därför
// konsekvent "förfrågan" och aldrig "boka".
//
// OBS: allt ligger i localStorage tills Supabase etapp A är klar. Ägarens
// kalender syns alltså BARA för ägaren själv än så länge, oavsett vad
// synlighetsreglaget säger. Gränssnittet är byggt så att det fungerar
// oförändrat när datan flyttar.
// =========================

const RENTAL_MODES = { KORTTID: "korttid", LANGTID: "langtid" };
const WEEKDAY_LABELS = ["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"];
const MONTH_NAMES = ["januari","februari","mars","april","maj","juni",
                     "juli","augusti","september","oktober","november","december"];

// Vilken månad kalendern visar just nu. Per fastighet, bara i minnet —
// det är en vy-inställning och hör inte hemma i sparad state.
const _rentalMonthView = {};

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function todayIso() { return isoDate(new Date()); }

// Ägarens status för hemsidan (Passiv/Uthyrning/Till salu). Sparas i
// claimData.visibility — samma fält som kartmarkören redan läste
// (addClaimedMarkers, se `vis` där) men som statusväljaren i Min sida
// aldrig skrev till. Därför hoppade den alltid tillbaka till Passiv:
// setStatus() var bara en DOM-uppdatering, inget sparades och nästa
// rendering byggde om knapparna från det hårdkodade startläget.
const HOME_STATUS_META = {
  passive: { desc: "Fastigheten visas passivt — besökare kan visa intresse utan aktiv försäljning." },
  rent:    { desc: "Fastigheten är listad för uthyrning. Fyll i detaljer nedan." },
  sale:    { desc: "Fastigheten är listad till salu. Fyll i detaljer nedan." },
};

function getHomeStatus(state) {
  const vis = (state || loadState()).claimData?.visibility;
  return vis === "sale" ? "sale" : vis === "rent" ? "rent" : "passive";
}

function saveHomeStatus(m) {
  const s = loadState();
  s.claimData = { ...(s.claimData || {}), visibility: m };
  saveState(s);
}

function getRental(pid) {
  if (!pid) return null;
  return (loadState().rentalAvailability || {})[pid] || null;
}

function saveRental(pid, patch) {
  if (!pid) return;
  const st = loadState();
  st.rentalAvailability = st.rentalAvailability || {};
  const prev = st.rentalAvailability[pid] || { mode: RENTAL_MODES.KORTTID, days: {}, visible: false };
  st.rentalAvailability[pid] = { ...prev, ...patch, updatedAt: new Date().toISOString() };
  saveState(st);
}

// Är fastigheten ledig ett givet datum? Svaret beror på läget.
function isRentalDayAvailable(rental, iso) {
  if (!rental) return false;
  if (rental.mode === RENTAL_MODES.LANGTID) {
    if (!rental.from) return false;
    if (iso < rental.from) return false;
    if (rental.to && iso > rental.to) return false;
    return true;
  }
  return !!rental.days?.[iso];
}

// Alla datum i ett spann, inklusive båda ändarna.
function datesInRange(fromIso, toIso) {
  const out = [];
  const d = new Date(fromIso + "T12:00:00");
  const end = new Date(toIso + "T12:00:00");
  if (isNaN(d) || isNaN(end) || end < d) return out;
  while (d <= end) { out.push(isoDate(d)); d.setDate(d.getDate() + 1); }
  return out;
}

// =========================
// KALENDER
// Måndagsstart, som är svensk standard och som Leaflet inte hjälper till med.
// =========================
function renderRentalCalendar(pid, opts = {}) {
  const editable = !!opts.editable;
  const rental = getRental(pid) || { mode: RENTAL_MODES.KORTTID, days: {} };
  const key = String(pid);
  const now = new Date();
  const view = _rentalMonthView[key] || { y: now.getFullYear(), m: now.getMonth() };
  const first = new Date(view.y, view.m, 1);
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();

  // getDay() ger söndag = 0. Skifta så måndag blir 0.
  const lead = (first.getDay() + 6) % 7;
  const today = todayIso();

  let cells = "";
  for (let i = 0; i < lead; i++) cells += `<div class="cal-cell cal-blank"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = isoDate(new Date(view.y, view.m, d));
    const avail = isRentalDayAvailable(rental, iso);
    const past = iso < today;
    const cls = [
      "cal-cell",
      avail ? "cal-avail" : "",
      past ? "cal-past" : "",
      iso === today ? "cal-today" : "",
      editable && !past ? "cal-editable" : "",
    ].filter(Boolean).join(" ");
    // Långtidsläget räknas fram ur från/till och går inte att klicka i.
    const clickable = editable && !past && rental.mode === RENTAL_MODES.KORTTID;
    cells += clickable
      ? `<button type="button" class="${cls}" onclick="toggleRentalDay('${key}','${iso}')">${d}</button>`
      : `<div class="${cls}">${d}</div>`;
  }

  return `
    <div class="cal-wrap">
      <div class="cal-head">
        <button type="button" class="cal-nav" onclick="shiftRentalMonth('${key}',-1)" aria-label="Föregående månad"><i class="ti ti-chevron-left"></i></button>
        <div class="cal-title">${MONTH_NAMES[view.m]} ${view.y}</div>
        <button type="button" class="cal-nav" onclick="shiftRentalMonth('${key}',1)" aria-label="Nästa månad"><i class="ti ti-chevron-right"></i></button>
      </div>
      <div class="cal-grid cal-weekdays">${WEEKDAY_LABELS.map(w => `<div class="cal-wd">${w}</div>`).join("")}</div>
      <div class="cal-grid">${cells}</div>
    </div>`;
}

function shiftRentalMonth(pid, delta) {
  const key = String(pid);
  const now = new Date();
  const v = _rentalMonthView[key] || { y: now.getFullYear(), m: now.getMonth() };
  const d = new Date(v.y, v.m + delta, 1);
  _rentalMonthView[key] = { y: d.getFullYear(), m: d.getMonth() };
  refreshRentalViews(pid);
}

function toggleRentalDay(pid, iso) {
  const rental = getRental(pid) || { mode: RENTAL_MODES.KORTTID, days: {}, visible: false };
  const days = { ...(rental.days || {}) };
  // Bara lediga dagar sparas. Att lagra varje upptagen dag också skulle
  // fylla localStorage med nollor för alla dagar som aldrig valts.
  if (days[iso]) delete days[iso]; else days[iso] = true;
  saveRental(pid, { days, mode: RENTAL_MODES.KORTTID });
  refreshRentalViews(pid);
}

// Rita om det som visar kalendern, utan att rendera hela vyn på nytt —
// annars tappar man scrollposition varje gång man klickar i en dag.
function refreshRentalViews(pid) {
  const own = document.getElementById("rentalOwnerCalendar");
  if (own) own.innerHTML = renderRentalCalendar(pid, { editable: true });
  const vis = document.getElementById("rentalVisitorCalendar");
  if (vis) vis.innerHTML = renderRentalCalendar(pid, { editable: false });
  const sum = document.getElementById("rentalSummary");
  if (sum) sum.textContent = rentalSummaryText(pid);
}

function rentalSummaryText(pid) {
  const r = getRental(pid);
  if (!r) return "Ingen tillgänglighet angiven.";
  const kr = (v) => Number(v).toLocaleString("sv-SE") + " kr";
  const delar = [];

  if (r.mode === RENTAL_MODES.LANGTID) {
    delar.push(r.from ? `Ledig från ${r.from}` : "Inget startdatum angivet");
    if (r.price) delar.push(`${kr(r.price)}/mån`);
  } else {
    const n = Object.keys(r.days || {}).filter(d => d >= todayIso()).length;
    delar.push(n ? `${n} lediga ${n === 1 ? "dag" : "dagar"} framåt` : "Inga lediga dagar valda framåt");
    if (r.price) delar.push(`${kr(r.price)}/natt`);
    if (r.minNights) delar.push(`minst ${r.minNights} ${r.minNights === 1 ? "natt" : "nätter"}`);
  }
  if (r.rooms) delar.push(`${r.rooms} rum`);
  return delar.join(" · ") + ".";
}

// =========================
// ÄGARENS VY
// =========================
function renderRentalOwnerCard(pid) {
  if (!pid) return "";
  const r = getRental(pid) || { mode: RENTAL_MODES.KORTTID, days: {}, visible: false };
  const isKort = r.mode !== RENTAL_MODES.LANGTID;
  const reqs = (loadState().rentalRequests || {})[pid] || [];
  const nya = reqs.filter(x => x.status === "ny").length;

  return `
    <div class="card rental-card" style="margin-bottom:12px;">
      <div class="card-title">Uthyrning</div>
      <div class="wish-intro">
        Förbered när fastigheten är ledig. Kalendern syns för andra först när uthyrning öppnas, tillsammans med BankID. ifound kommer aldrig att hantera bokning eller betalning — ni gör upp direkt med varandra.
      </div>

      ${isKort ? `
        <div class="rental-hint">Klicka i de dagar fastigheten är ledig. Klicka igen för att ta bort.</div>
        <div id="rentalOwnerCalendar">${renderRentalCalendar(pid, { editable: true })}</div>
      ` : `
        <div class="rental-hint" style="margin-top:10px;">
          Startdatum och hyra anges under Uthyrningsdetaljer i bostadsprofilen.
          Byt kontraktstyp till Korttid där om du vill välja enskilda dagar i stället.
        </div>
      `}

      <div class="rental-summary" id="rentalSummary">${rentalSummaryText(pid)}</div>

      <div class="field-group" style="margin-top:10px;">
        <label class="label">Villkor eller upplysning <span style="font-weight:400;">(valfritt)</span></label>
        <input class="input" id="rentalNote" maxlength="120" placeholder="t.ex. minst tre nätter, husdjur går bra" value="${(r.note || "").replace(/"/g, "&quot;")}" />
      </div>

      <label class="wish-toggle">
        <input type="checkbox" id="rentalVisible" ${r.visible ? "checked" : ""} />
        <span>
          <strong>Visa tillgängligheten för besökare</strong>
          <em>${r.visible
            ? "Sparat för att visas när uthyrning öppnas för andra."
            : "Kalendern är privat. Du ser den själv, men ingen annan."}</em>
        </span>
      </label>

      <button class="save-btn" id="saveRentalBtn">Spara uthyrning</button>

      ${reqs.length ? `
        <div class="rental-reqs">
          <div class="rental-reqs-title">Förfrågningar ${nya ? `<span class="rental-badge">${nya} ny${nya === 1 ? "" : "a"}</span>` : ""}</div>
          ${reqs.slice().reverse().map(rq => `
            <div class="rental-req ${rq.status === "ny" ? "is-new" : ""}">
              <div class="rental-req-dates">${rq.from} – ${rq.to}</div>
              ${rq.message ? `<div class="rental-req-msg">${escapeHtmlBasic(rq.message)}</div>` : ""}
              <div class="rental-req-meta">${new Date(rq.createdAt).toLocaleDateString("sv-SE")}${rq.byEmail ? ` · ${escapeHtmlBasic(rq.byEmail)}` : " · anonym"}</div>
            </div>`).join("")}
        </div>` : ""}

      ${r.updatedAt ? `<div class="wish-meta">Senast ändrat ${new Date(r.updatedAt).toLocaleDateString("sv-SE")}</div>` : ""}
    </div>`;
}

function setRentalMode(pid, mode) {
  saveRental(pid, { mode });
  render();
}

// Kontraktstypen ÄR lägesväljaren. Att ha en separat knappgrupp för
// korttid/långtid vid sidan av en kontraktstyp som redan har alternativet
// Korttid gav två reglage för samma sak, som kunde säga emot varandra.
function setRentalContract(pid, value) {
  saveRental(pid, {
    contractType: value,
    mode: value === "Korttid" ? RENTAL_MODES.KORTTID : RENTAL_MODES.LANGTID,
  });
  render();
}

// Enkel escaping för text som användare skrivit. Meddelanden går rakt in i
// innerHTML annars, och det är en självmålsvektor även i en prototyp.
function escapeHtmlBasic(str) {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// =========================
// BESÖKARENS VY
// =========================
function renderRentalVisitorBlock(pid, name, opts = {}) {
  const r = getRental(pid);
  if (!r || !r.visible) return "";
  const hasAny = r.mode === RENTAL_MODES.LANGTID ? !!r.from : Object.keys(r.days || {}).some(d => d >= todayIso());
  if (!hasAny) return "";

  // Ägaren ska se exakt samma kort som besökare gör — annars går det inte
  // att kolla att kalendern och lediga dagar faktiskt syns rätt för sin
  // egen fastighet. Det som INTE ska visas för ägaren är knappen att
  // skicka en förfrågan, eftersom man inte kan skicka en förfrågan till
  // sig själv.
  const isOwner = !!opts.isOwner;

  return `
    <div class="rental-visitor">
      <div class="rental-visitor-head">
        <i class="ti ti-calendar-event"></i>
        <span>${r.mode === RENTAL_MODES.LANGTID ? "Ledig för uthyrning" : "Lediga dagar"}</span>
      </div>
      <div id="rentalVisitorCalendar">${renderRentalCalendar(pid, { editable: false })}</div>
      <div class="rental-summary" id="rentalSummary">${rentalSummaryText(pid)}</div>
      ${r.note ? `<div class="rental-note">${escapeHtmlBasic(r.note)}</div>` : ""}
      ${isOwner
        ? `<div class="rental-hint">Så här ser besökare din uthyrning. Förfrågningar hanterar du i Min sida.</div>`
        : `<div class="rental-hint">Förfrågningar med datum kommer senare. Vill du nå ägaren nu, markera intresse och skriv ett meddelande.</div>`}
    </div>`;
}

// =========================
// FÖRFRÅGAN
// =========================
function openRentalRequestModal(pid, name) {
  const session = loadSession();
  if (!session?.email) {
    // Samma regel som för intressemeddelanden: en förfrågan utan svarsväg
    // är värdelös för ägaren.
    toast("Skapa konto för att skicka en förfrågan — ägaren behöver kunna svara.");
    return;
  }
  document.getElementById("rental-modal-overlay")?.remove();

  const r = getRental(pid) || {};
  const overlay = document.createElement("div");
  overlay.id = "rental-modal-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;padding:28px;width:100%;max-width:420px;box-shadow:0 24px 64px rgba(0,0,0,.2);font-family:var(--font-body);">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px;">
        <div>
          <div style="font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:4px;">Förfrågan om uthyrning</div>
          <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">${escapeHtmlBasic(name)}</div>
        </div>
        <button onclick="document.getElementById('rental-modal-overlay').remove()" style="width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;flex-shrink:0;">✕</button>
      </div>

      <div style="background:var(--page-bg);border-radius:12px;padding:14px 16px;margin-bottom:18px;font-size:13px;color:var(--ink-soft);line-height:1.6;">
        Det här är en förfrågan, inte en bokning. Ägaren svarar direkt till dig, och ni kommer överens utanför ifound.
      </div>

      <div class="two-fields">
        <div class="field-group"><label class="label">Från</label><input class="input" type="date" id="reqFrom" min="${todayIso()}" value="${r.from && r.mode === RENTAL_MODES.LANGTID ? r.from : ""}" /></div>
        <div class="field-group"><label class="label">Till</label><input class="input" type="date" id="reqTo" min="${todayIso()}" /></div>
      </div>

      <div class="field-group" style="margin-top:12px;">
        <label class="label">Meddelande <span style="font-weight:400;">(valfritt)</span></label>
        <textarea id="reqMessage" style="width:100%;border:0.5px solid rgba(17,24,39,.12);border-radius:9px;padding:11px 13px;font-size:13px;font-family:var(--font-body);color:var(--ink);outline:none;min-height:90px;resize:vertical;line-height:1.6;background:#fff;" placeholder="Berätta kort vilka ni är och varför ni vill hyra."></textarea>
      </div>

      <div id="reqError" style="display:none;color:var(--clay,#B5573C);font-size:12.5px;margin-top:10px;line-height:1.5;"></div>

      <button class="btn-primary" style="width:100%;margin-top:16px;" onclick="submitRentalRequest('${String(pid).replace(/'/g, "\\'")}')">Skicka förfrågan</button>
    </div>`;
  overlay.addEventListener("click", e => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

function submitRentalRequest(pid) {
  const from = document.getElementById("reqFrom")?.value;
  const to = document.getElementById("reqTo")?.value;
  const message = document.getElementById("reqMessage")?.value?.trim() || "";
  const err = document.getElementById("reqError");
  const fail = (msg) => { if (err) { err.textContent = msg; err.style.display = "block"; } };

  if (!from || !to) return fail("Fyll i både från- och tilldatum.");
  if (to < from) return fail("Slutdatumet ligger före startdatumet.");
  if (from < todayIso()) return fail("Startdatumet har redan passerat.");

  // Kontrollera mot ägarens tillgänglighet. En förfrågan på dagar ägaren
  // markerat som upptagna är bara brus för båda parter.
  const rental = getRental(pid);
  const range = datesInRange(from, to);

  if (rental?.minNights && range.length < rental.minNights) {
    return fail(`Ägaren hyr ut minst ${rental.minNights} nätter. Du har valt ${range.length}.`);
  }

  const upptagna = range.filter(d => !isRentalDayAvailable(rental, d));
  if (upptagna.length) {
    return fail(upptagna.length === range.length
      ? "Ingen av dagarna är markerad som ledig."
      : `${upptagna.length} av ${range.length} dagar är inte lediga. Första upptagna: ${upptagna[0]}.`);
  }

  const st = loadState();
  st.rentalRequests = st.rentalRequests || {};
  st.rentalRequests[pid] = st.rentalRequests[pid] || [];
  st.rentalRequests[pid].push({
    id: `req_${Date.now()}`,
    from, to, message,
    byEmail: loadSession()?.email || null,
    status: "ny",
    createdAt: new Date().toISOString(),
  });
  saveState(st);

  document.getElementById("rental-modal-overlay")?.remove();
  toast(`Förfrågan skickad för ${from} till ${to}.`);
}

// =========================
// INTRESSE-MODAL
// =========================
function openInterestModal(feature, pid, name, opts = {}) {
  // opts (byggkartan): { rubrik, meddelande, vidSkick(meddelande) }
  window._interestVidSkick = opts.vidSkick || null;
  const existing = document.getElementById('interest-modal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'interest-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;';

  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;padding:28px;width:100%;max-width:420px;box-shadow:0 24px 64px rgba(0,0,0,.2);font-family:var(--font-body);">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;">
        <div>
          <div style="font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:4px;">${escapeHtmlBasic(opts.rubrik || "Visa intresse")}</div>
          <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">${name}</div>
        </div>
        <button onclick="closeInterestModal()" style="width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;flex-shrink:0;">✕</button>
      </div>

      <div style="background:var(--page-bg);border-radius:12px;padding:14px 16px;margin-bottom:20px;font-size:13px;color:var(--ink-soft);line-height:1.6;">
        ${isParcelClaimed(pid)
          ? `Ägaren finns på ifound och får ditt intresse direkt i appen.`
          : `Ägaren är <strong style="color:var(--ink);">inte med på ifound ännu</strong> och ser det här först om de går med.${VYKORT_PA ? " I nästa steg kan du välja att uppmärksamma dem med ett vykort hem i brevlådan." : " Ditt intresse ligger kvar på fastigheten tills dess."}`}
      </div>

      <div style="margin-bottom:16px;">
        <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:6px;">Meddelande till ägaren <span style="font-weight:400;text-transform:none;letter-spacing:0;">(valfritt)</span></label>
        <textarea id="interestMessage" style="width:100%;border:0.5px solid rgba(17,24,39,.12);border-radius:9px;padding:11px 13px;font-size:13px;font-family:var(--font-body);color:var(--ink);outline:none;min-height:100px;resize:vertical;line-height:1.6;background:#fff;" placeholder="Ex: Jag är intresserad av att köpa denna fastighet om ni någonsin funderar på att sälja. Hör gärna av er!">${escapeHtmlBasic(opts.meddelande || "")}</textarea>
        ${harAnvandarnamn() || !loadSession()?.email ? "" : `<div class="profil-falt" id="interestProfil">
          <div class="profil-falt-rubrik">Välj ett användarnamn — det är det ägaren ser när du skriver</div>
          ${anvandarnamnFaltHtml("interest")}</div>`}
        <div style="font-size:11px;color:var(--ink-muted);margin-top:6px;line-height:1.5;">${harAnvandarnamn()
          ? `Skriver du ett meddelande skickas det från <strong style="color:var(--ink);">@${escapeHtmlBasic(mittAnvandarnamn())}</strong>. Ägaren kan se din profil — inte ditt namn eller din e-post.`
          : `Skriver du ett meddelande skickas det från ditt användarnamn. Ägaren kan se din profil — inte ditt namn eller din e-post.`} Telefon och e-post delar du själv när ägaren har svarat. Ett meddelande kan tas tillbaka tills ägaren har läst det. Under testperioden kan ifound läsa meddelanden för att stoppa bedrägerier.</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <button id="sendInterestBtn" style="width:100%;padding:13px;border-radius:11px;border:none;background:var(--accent);color:#fff;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;">
          <i class="ti ti-star" aria-hidden="true"></i> ${opts.vidSkick ? "Skicka frågan" : "Skicka intresse"}
        </button>
        <button onclick="sendInterestWithoutMessage('${pid}', '${name}')" style="width:100%;padding:11px;border-radius:11px;border:0.5px solid rgba(17,24,39,.12);background:transparent;color:var(--ink-soft);font-size:13px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
          Bara markera intresse utan meddelande
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeInterestModal(); });

  document.getElementById('sendInterestBtn').onclick = () => {
    const msg = document.getElementById('interestMessage').value.trim();
    // Ett meddelande måste kunna besvaras. Utan konto finns ingen i andra änden,
    // så meddelande kräver inloggning — men enkel intressemarkering gör det inte.
    if (msg && !loadSession()?.email) {
      const s = loadState();
      s.pendingInterest = { pid, name, message: msg };
      saveState(s);
      toast("Skapa ett konto så ägaren kan svara dig.");
      openAuthModal('reg');
      return;
    }
    saveInterest(pid, name, msg);
  };
}

function closeInterestModal() {
  const overlay = document.getElementById('interest-modal-overlay');
  if (overlay) overlay.remove();
  window._interestVidSkick = null;
}

function sendInterestWithoutMessage(pid, name) {
  saveInterest(pid, name, '');
}

// Egen bild på en fastighet man fastnat för — "så här såg det ut när jag stannade".
// Sparas lokalt per fastighet, bara för användaren själv. Skiljt från ägarens
// officiella bilder; detta är ett minne, inte en presentation.
function getMyPhoto(pid) {
  return (loadState().myPhotos || {})[pid] || null;
}
function saveMyPhoto(pid, dataUrl, name) {
  const s = loadState();
  s.myPhotos = s.myPhotos || {};
  s.parcelNames = s.parcelNames || {};
  if (name) s.parcelNames[pid] = name;
  s.myPhotos[pid] = dataUrl;
  saveState(s);
}
function removeMyPhoto(pid) {
  const s = loadState();
  if (s.myPhotos) { delete s.myPhotos[pid]; saveState(s); }
}
function handleMyPhotoPick(pid, name, input) {
  const file = input.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { toast("Välj en bildfil."); return; }
  const reader = new FileReader();
  reader.onload = () => {
    // Skala ner till max 900px bred så localStorage inte fylls av megabytes
    const img = new Image();
    img.onload = () => {
      const max = 900, scale = Math.min(1, max / img.width);
      const cv = document.createElement("canvas");
      cv.width = img.width * scale; cv.height = img.height * scale;
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      try {
        saveMyPhoto(pid, cv.toDataURL("image/jpeg", 0.72), name);
        toast("Bild sparad. Du hittar den bland dina fastigheter.");
        if (window._currentPanelFeature) renderParcelPanel(window._currentPanelFeature);
      } catch { toast("Kunde inte spara bilden — den kan vara för stor."); }
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

async function saveInterest(pid, name, message) {
  const vidSkick = window._interestVidSkick;
  const btn = document.getElementById("sendInterestBtn");
  // Meddelanden skickas från användarnamnet (beslut 30 nov 2026).
  if (message && !harAnvandarnamn()) {
    if (!document.getElementById("interestAnvandarnamn")) { toast("Välj ett användarnamn på Min sida först."); return; }
    if (btn) btn.disabled = true;
    const ok = await sparaAnvandarnamnFalt("interest");
    if (!ok) { if (btn) btn.disabled = false; return; }
  }
  if (btn) btn.disabled = true;
  const s = loadState();
  s.parcelNames = s.parcelNames || {};
  s.parcelNames[pid] = name;
  saveState(s);

  // Meddelandet först: avvisas det (kontaktuppgifter, betalning) ska man
  // kunna rätta texten utan att något redan skickats.
  if (message) {
    const { error } = await sbKlient().rpc("skicka_meddelande", { vald_fid: pid, text_in: message });
    if (error) {
      if (btn) btn.disabled = false;
      toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte skicka meddelandet just nu.");
      return;
    }
    MINA_SAMTAL = null;
  }
  try { await skickaIntresse(pid, true); }
  catch (e) {
    if (btn) btn.disabled = false;
    toast("Kunde inte spara intresset just nu. Försök igen.");
    return;
  }

  try { vidSkick?.(message); } catch {}
  closeInterestModal();
  redrawLayer();

  // Re-render panel if still open
  renderParcelPanel({ properties: { fastighet: name }, geometry: null, _pid: pid });

  // Är ägaren inte på ifound är intresset osynligt för dem. Erbjud vykortet
  // direkt här — användaren är som mest engagerad i just detta ögonblick.
  const unclaimed = !isParcelClaimed(pid);
  const pc = getPostcardStatus(pid);
  const loggedIn = !!loadSession()?.email;
  if (VYKORT_PA && unclaimed && !pc.sent && loggedIn) {
    setTimeout(() => openPostcardModal(pid, name, true), 220);
    return;
  }

  efterIntresse(pid, name, !!message);
}

// =========================
// VYKORT — "UPPMÄRKSAMMA FASTIGHETSÄGAREN"
// Kärnproblemet: en intresseanmälan är värdelös om ägaren aldrig får veta.
// Vi bryter igenom med fysisk post till fastighetens registrerade ägare.
// =========================

// Pris per vykort (tryck + porto + registerslagning + marginal). Justeras när
// vi har riktiga kostnader från tryckleverantör och Lantmäteriet-licens.
const POSTCARD_PRICE_SEK = 49;

// Avstängt 25 okt: vykortet kräver Lantmäteriets ägaruppgifter och betalning,
// och inget av det finns än. Allt nedan ligger kvar men erbjuds inte.
const VYKORT_PA = false;

// Karenstid — samma fastighet får inte spammas. Räknas per fastighet, inte per
// användare, annars kan tio personer trigga tio vykort samma vecka.
const POSTCARD_COOLDOWN_DAYS = 90;

// Är fastigheten redan claimad? Då finns ägaren i appen och behöver inget brev.
function isParcelClaimed(pid) {
  const norm = v => String(v).toUpperCase().replace(/[^A-ZÅÄÖ0-9]/g, '');
  const n = norm(pid);
  const st = loadState();
  if (st.ownerParcelId && norm(st.ownerParcelId) === n) return true;
  return !!AGARE[pid] || AGARE_I_VY.has(String(pid));
}

function getPostcardStatus(pid) {
  const s = loadState();
  const rec = (s.postcards || {})[pid];
  if (!rec) return { sent: false };
  const days = (Date.now() - new Date(rec.sentAt).getTime()) / 86400000;
  return {
    sent: true,
    record: rec,
    inCooldown: days < POSTCARD_COOLDOWN_DAYS,
    daysLeft: Math.ceil(POSTCARD_COOLDOWN_DAYS - days),
  };
}

function openPostcardModal(pid, name, afterInterest = false) {
  const session = loadSession();
  if (!session?.email) {
    openAuthModal('reg');
    toast("Skapa ett konto för att skicka vykort — vi behöver kunna nå dig om ägaren hör av sig.");
    return;
  }

  const status = getPostcardStatus(pid);
  if (status.inCooldown) {
    toast(`Ett vykort skickades nyligen till den här fastigheten. Nästa kan skickas om ${status.daysLeft} dagar.`);
    return;
  }

  const existing = document.getElementById('postcard-modal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'postcard-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;';

  const slug = String(pid).toLowerCase().replace(/[^a-z0-9åäö]+/g, '-').replace(/^-|-$/g, '');

  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;padding:28px;width:100%;max-width:460px;box-shadow:0 24px 64px rgba(0,0,0,.2);font-family:var(--font-body);margin:auto;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px;">
        <div>
          <div style="font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:4px;">Uppmärksamma ägaren</div>
          <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">${name}</div>
        </div>
        <button onclick="closePostcardModal()" style="width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;flex-shrink:0;">✕</button>
      </div>

      ${afterInterest ? `
        <div style="display:flex;gap:9px;align-items:flex-start;background:#F0FDF4;border:0.5px solid rgba(22,163,74,.25);border-radius:11px;padding:11px 13px;margin-bottom:16px;">
          <i class="ti ti-check" style="font-size:15px;color:#16a34a;flex-shrink:0;margin-top:1px;" aria-hidden="true"></i>
          <div style="font-size:12px;color:#15803d;font-weight:500;line-height:1.5;">
            Ditt intresse är sparat på fastigheten.
          </div>
        </div>
      ` : ''}

      <div style="font-size:13px;color:var(--ink-soft);line-height:1.65;margin-bottom:18px;">
        ${afterInterest
          ? `Men ägaren är inte med på ifound ännu och ser inte ditt intresse förrän de claimar sin fastighet och skaffar ett konto. Vill du att de får veta redan nu? Vi skickar ett fysiskt vykort hem till fastighetens registrerade ägare.`
          : `Ägaren är inte med på ifound ännu och vet därför inte att du finns. Vi skickar ett fysiskt vykort till fastighetens registrerade ägare och berättar att någon visat intresse.`}
      </div>

      <!-- Förhandsvisning av vykortet -->
      <div class="postcard-preview">
        <div class="postcard-stamp"><i class="ti ti-home-heart" aria-hidden="true"></i></div>
        <div class="postcard-eyebrow">ifound.se</div>
        <div class="postcard-headline">Någon är intresserad av<br><strong>${name}</strong></div>
        <div class="postcard-body">
          En person har via ifound.se visat intresse för din fastighet. Vi vet inte om du någonsin vill sälja — men nu vet du att intresset finns.
        </div>
        <div class="postcard-footer">ifound.se/${slug}</div>
      </div>

      <div style="display:flex;align-items:center;gap:10px;background:var(--page-bg);border-radius:11px;padding:12px 14px;margin:16px 0;">
        <i class="ti ti-mail-fast" style="font-size:20px;color:var(--accent);flex-shrink:0;" aria-hidden="true"></i>
        <div style="font-size:12px;color:var(--ink-soft);line-height:1.55;">
          Skickas som brev inom 2–3 arbetsdagar. Ditt namn står <strong style="color:var(--ink);">inte</strong> på kortet — du är anonym tills du själv väljer annat.
        </div>
      </div>

      <label style="display:flex;gap:9px;align-items:flex-start;font-size:12px;color:var(--ink-soft);line-height:1.55;margin-bottom:16px;cursor:pointer;">
        <input type="checkbox" id="postcardConsent" style="margin-top:2px;flex-shrink:0;width:15px;height:15px;accent-color:var(--accent);" />
        <span>Jag intygar att mitt intresse är seriöst och att vykortet inte skickas för att störa ägaren.</span>
      </label>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:13px 0;border-top:0.5px solid rgba(17,24,39,.10);margin-bottom:14px;">
        <span style="font-size:13px;color:var(--ink-soft);">Tryck, porto och hantering</span>
        <span style="font-size:16px;font-weight:500;color:var(--ink);letter-spacing:-.02em;">${POSTCARD_PRICE_SEK} kr</span>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;">
        <button id="confirmPostcardBtn" style="width:100%;padding:13px;border-radius:11px;border:none;background:var(--accent);color:#fff;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:not-allowed;display:flex;align-items:center;justify-content:center;gap:8px;opacity:.5;" disabled>
          <i class="ti ti-send" aria-hidden="true"></i> Skicka vykortet
        </button>
        <button onclick="closePostcardModal()" style="width:100%;padding:11px;border-radius:11px;border:0.5px solid rgba(17,24,39,.12);background:transparent;color:var(--ink-soft);font-size:13px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
          ${afterInterest ? "Nej tack — jag väntar" : "Inte nu"}
        </button>
        ${afterInterest ? `<div style="font-size:11px;color:var(--ink-muted);text-align:center;line-height:1.5;">Du kan skicka vykortet senare från fastighetens panel.</div>` : ''}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closePostcardModal(); });

  const consent = document.getElementById('postcardConsent');
  const btn = document.getElementById('confirmPostcardBtn');
  consent.onchange = () => {
    btn.disabled = !consent.checked;
    btn.style.opacity = consent.checked ? '1' : '.5';
    btn.style.cursor = consent.checked ? 'pointer' : 'not-allowed';
  };
  btn.onclick = () => { if (consent.checked) sendPostcard(pid, name); };
}

function closePostcardModal() {
  const overlay = document.getElementById('postcard-modal-overlay');
  if (overlay) overlay.remove();
}

function sendPostcard(pid, name) {
  const session = loadSession();
  const s = loadState();
  s.postcards = s.postcards || {};
  s.parcelNames = s.parcelNames || {};
  s.parcelNames[pid] = name;
  s.postcards[pid] = {
    sentAt: new Date().toISOString(),
    sentBy: session?.email || null,
    priceSek: POSTCARD_PRICE_SEK,
    // Prototyp: kön hanteras av backend i Supabase. queued → printed → posted → delivered
    status: 'queued',
  };
  saveState(s);
  closePostcardModal();
  toast("Vykortet är på väg! Vi hör av oss om ägaren går med på ifound.");
  const feat = window._currentPanelFeature;
  if (feat && window._currentPanelPid === pid) renderParcelPanel(feat);
}

// =========================
// AVSTYCKNING / DRAW
// =========================
let drawControl = null;
let drawnItems = null;
let activeDrawFeature = null;

function startDrawSubdivision(feature) {
  // Remove existing draw if any
  stopDraw();
  activeDrawFeature = feature;

  // Init drawn items layer
  drawnItems = new L.FeatureGroup().addTo(map);

  // Custom draw control — only polygon
  drawControl = new L.Control.Draw({
    position: 'topright',
    draw: {
      polygon: {
        allowIntersection: false,
        showArea: false, // leaflet-draw 1.0.4: showArea:true kraschar rektangelritning (readableArea)
        shapeOptions: {
          color: '#B8233A',
          weight: 2,
          fillColor: '#B8233A',
          fillOpacity: 0.15,
        },
        guideLayers: [],
        snapDistance: 10,
      },
      rectangle: {
        shapeOptions: {
          color: '#B8233A',
          weight: 2,
          fillColor: '#B8233A',
          fillOpacity: 0.15,
        },
      },
      circle: false,
      circlemarker: false,
      marker: false,
      polyline: false,
    },
    edit: { featureGroup: drawnItems },
  });

  map.addControl(drawControl);

  // Show instructions
  const panel = document.getElementById("panel");
  if (panel) {
    panel.innerHTML = `
      <button class="panel-close" id="cancelDrawBtn">✕</button>
      <div class="panel-eyebrow">Avstyckning</div>
      <div class="panel-name" style="font-size:15px;">${prettyName(feature)}</div>
      <div style="margin:12px 0;padding:12px;background:var(--accent-soft);border-radius:10px;font-size:12px;color:#7F1D1D;line-height:1.6;">
        <strong>Rita det område du är intresserad av.</strong><br>
        Klicka på kartan för att markera hörnen. Dubbelklicka för att avsluta.
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button id="drawPolygonBtn" class="panel-btn" style="flex:1;background:var(--accent);color:#fff;border-color:var(--accent);">
          <i class="ti ti-vector-triangle"></i> Rita polygon
        </button>
        <button id="drawRectBtn" class="panel-btn" style="flex:1;">
          <i class="ti ti-rectangle"></i> Rita rektangel
        </button>
      </div>
      <div id="drawStatus" style="font-size:12px;color:var(--ink-muted);text-align:center;margin-top:8px;min-height:20px;"></div>
    `;
    panel.classList.remove("hidden");
  }

  document.getElementById("cancelDrawBtn").onclick = () => {
    stopDraw();
    closePanel();
  };

  document.getElementById("drawPolygonBtn").onclick = () => {
    new L.Draw.Polygon(map, drawControl.options.draw.polygon).enable();
    document.getElementById("drawStatus").textContent = "Klicka på kartan för att starta — dubbelklicka för att avsluta";
  };

  document.getElementById("drawRectBtn").onclick = () => {
    new L.Draw.Rectangle(map, drawControl.options.draw.rectangle).enable();
    document.getElementById("drawStatus").textContent = "Klicka och dra för att rita ett område";
  };

  // Listen for drawn shape
  map.on(L.Draw.Event.CREATED, onDrawCreated);
}

function onDrawCreated(e) {
  window._lastDrawCreatedAt = Date.now();
  if (drawnItems) drawnItems.addLayer(e.layer);
  showSubdivisionConfirm(e.layer);
}

function showSubdivisionConfirm(layer) {
  // Rektangel och polygon har olika latlng-struktur; skydda area-beräkningen
  // så att ett fel inte hindrar hela panelen från att ritas.
  let area = null;
  try {
    const latlngs = layer.getLatLngs();
    const ring = Array.isArray(latlngs[0]) ? latlngs[0] : latlngs;
    if (L.GeometryUtil && ring && ring.length >= 3) {
      area = L.GeometryUtil.geodesicArea(ring);
    }
  } catch (err) {
    console.warn("Kunde inte beräkna area:", err);
  }
  const areaText = area ? `Ca ${Math.round(area)} m²` : "";
  const propName = activeDrawFeature ? prettyName(activeDrawFeature) : "fastigheten";

  const panel = document.getElementById("panel");
  if (panel) {
    panel.innerHTML = `
      <button class="panel-close" id="closeConfirmBtn">✕</button>
      <div class="panel-eyebrow">Bekräfta intresse</div>
      <div class="panel-name" style="font-size:15px;">${propName}</div>
      <div style="margin:12px 0;padding:12px;background:#F0FDF4;border-radius:10px;font-size:13px;color:#166534;line-height:1.6;">
        <i class="ti ti-check" style="color:#16a34a;"></i> <strong>Område markerat</strong>${areaText ? ' — ' + areaText : ''}<br>
        Spara ditt intresse för området? Ägaren ser det inte ännu — den delen bygger vi härnäst.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div>
          <label style="font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);display:block;margin-bottom:5px;">Meddelande (valfritt)</label>
          <textarea id="subdivisionMsg" class="input" placeholder="Berätta lite om ditt intresse..." style="min-height:70px;font-size:13px;"></textarea>
        </div>
        <button id="sendSubdivisionBtn" class="btn-primary" style="width:100%;justify-content:center;">
          <i class="ti ti-device-floppy"></i> Spara intresse
        </button>
        <button id="redrawBtn" style="background:transparent;border:none;font-size:12px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);">
          Rita om
        </button>
      </div>
    `;
  }

  document.getElementById("closeConfirmBtn").onclick = () => { stopDraw(); closePanel(); };

  document.getElementById("redrawBtn").onclick = () => {
    if (drawnItems) drawnItems.clearLayers();
    startDrawSubdivision(activeDrawFeature);
  };

  document.getElementById("sendSubdivisionBtn").onclick = () => {
    const msg = document.getElementById("subdivisionMsg").value.trim();
    sendSubdivisionInterest(activeDrawFeature, layer, msg);
  };
}

function sendSubdivisionInterest(feature, layer, message) {
  const pid = getParcelId(feature);
  const name = prettyName(feature);

  // Save to state
  const state = loadState();
  state.subdivisionInterests = state.subdivisionInterests || {};
  state.subdivisionInterests[pid] = {
    parcel: name,
    area: layer.toGeoJSON(),
    message,
    sentAt: new Date().toISOString(),
  };
  saveState(state);

  // Keep drawn area visible but styled as "sent"
  layer.setStyle({ color: "#16a34a", fillColor: "#16a34a", fillOpacity: 0.12, weight: 2 });

  stopDraw(false); // keep drawn layer

  const panel = document.getElementById("panel");
  if (panel) {
    panel.innerHTML = `
      <div style="text-align:center;padding:20px 16px;">
        <div style="width:48px;height:48px;border-radius:50%;background:#F0FDF4;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;">
          <i class="ti ti-check" style="font-size:24px;color:#16a34a;"></i>
        </div>
        <div style="font-size:16px;font-weight:500;letter-spacing:-.02em;color:var(--ink);margin-bottom:8px;">Intresse sparat</div>
        <div style="font-size:13px;color:var(--ink-soft);line-height:1.6;margin-bottom:20px;">
          Området du ritat på <strong>${name}</strong> är sparat hos dig. Ägaren ser det inte ännu. Vill du nå ägaren nu, markera intresse och skriv ett meddelande.
        </div>
        <button onclick="closePanel()" class="btn-primary" style="width:100%;justify-content:center;">Stäng</button>
      </div>
    `;
    panel.classList.remove("hidden");
  }

  toast("Intresse för avstyckning sparat.");
}

function stopDraw(clearLayers = true) {
  map.off(L.Draw.Event.CREATED, onDrawCreated);
  if (drawControl) { map.removeControl(drawControl); drawControl = null; }
  if (clearLayers && drawnItems) { drawnItems.remove(); drawnItems = null; }
  activeDrawFeature = null;
}

// =========================
// Panel
// =========================
function openPanel(html, klass = "") {
  const panel = document.getElementById("panel");
  if (!panel) return;
  panel.classList.remove("panel-bygg", "panel-mini");
  if (klass) panel.classList.add(klass);
  panel.innerHTML = '<div class="panel-handle"></div>' + html;
  panel.classList.remove("hidden");
  panel.scrollTop = 0;
}

function closePanel() {
  if (typeof clearFocusHighlight === "function") clearFocusHighlight();
  const panel = document.getElementById("panel");
  if (!panel) return;
  panel.classList.add("hidden");
  panel.innerHTML = "";
}

// =========================
// IMAGE UPLOAD (komprimerar till max 1280px JPEG — mobilfoton är 3-10 MB,
// localStorage rymmer bara ~5 MB totalt)
// =========================
function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Kunde inte läsa bilden"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Ogiltigt bildformat"));
      img.onload = () => {
        const MAX = 1280;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          const scale = MAX / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// =========================
// MOBILE BOTTOM TAB BAR
// =========================
function goTab(view) {
  if (view === "profile") {
    const session = loadSession();
    if (session?.email) { currentView = "dashboard"; render(); }
    else { openAuthModal("login"); }
    return;
  }
  currentView = view;
  render();
}

function mountBottomTabs(active) {
  const session = loadSession();
  const isLoggedIn = !!session?.email;
  const tabs = [
    { id: "welcome", icon: "ti-home",        label: "Hem" },
    { id: "map",     icon: "ti-map-2",       label: "Karta" },
    { id: "feed",    icon: "ti-layout-grid", label: "Utforska" },
    { id: "profile", icon: isLoggedIn ? "ti-user-check" : "ti-user", label: isLoggedIn ? "Min sida" : "Profil" },
  ].filter(t => t.id !== "feed" || UTFORSKA_PA);
  app.insertAdjacentHTML("beforeend", `
    <nav class="bottom-tabs">
      ${tabs.map(t => `
        <button class="bottom-tab ${active === t.id ? "active" : ""}" onclick="goTab('${t.id}')">
          <i class="ti ${t.icon}" aria-hidden="true"></i>
          <span>${t.label}</span>
        </button>
      `).join("")}
    </nav>
  `);
}

// Kända flerbostadshus/BRF:er i prototypen — ersätts av riktig fastighetsdata i Supabase.
// Intresse mot dessa gäller hela föreningen ("vill bo här"), inte en enskild ägare.
// =========================
// UPPLÅTELSEFORM — vem äger huset
//
// SKILD FRÅN BYGGNADSTYP, med avsikt. Byggnadstypen (villa/flerbostadshus)
// kommer från OSM och ändras nästan aldrig. Upplåtelseformen kommer från
// lagfaren ägare och ändras varje gång ett hus ombildas eller säljs. De ska
// därför kunna uppdateras oberoende av varandra — därav en egen fil.
//
// Den RIKTIGA källan är lagfaren ägare från Lantmäteriet, alternativt
// Bolagsverkets register bakvägen: en ekonomisk förening (org.nr på 7) som
// heter "Brf ..." och är skriven på adressen äger en bostadsrättsfastighet.
// Ett AB på samma plats är hyresfastighet. Tills den datan finns gäller
// enbart listan nedan — och det som INTE står här är okänt, inte BRF.
// =========================

const OWNERSHIP_FORMS = {
  BRF:        "brf",          // bostadsrättsförening äger fastigheten
  HYRES:      "hyresratt",    // privat hyresvärd
  ALLMANNYTTA:"allmannytta",  // kommunalt bostadsbolag
  SAMFALLD:   "samfalld",     // samfällighet, ägarlägenheter m.m.
};

// Manuellt verifierade fastigheter. Seed tills ägardata kopplas in.
// Fyll på med kommunala bolag först — de är få och täcker mycket.
const KNOWN_OWNERSHIP = {
  "HELSINGÖR 1": { form: OWNERSHIP_FORMS.ALLMANNYTTA, owner: "Helsingborgshem AB" },
};

// Förklassad ägardata, samma nyckel som types.json. Laddas separat och får
// saknas — appen ska fungera utan den, bara med mindre precision.
let STATIC_OWNERSHIP = { forms: {}, norm: {}, count: 0 };

const STATIC_OWNERSHIP_READY = (async () => {
  try {
    const res = await fetch("ownership.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const parcels = data.parcels || data.forms;
    if (!parcels || typeof parcels !== "object") throw new Error("oväntat format");
    STATIC_OWNERSHIP = { forms: parcels, norm: {}, count: Object.keys(parcels).length };
    for (const [k, v] of Object.entries(parcels)) {
      STATIC_OWNERSHIP.norm[normParcel(k)] = (typeof v === "string") ? { form: v } : v;
    }
    console.log(`[ifound] ✓ Ägardata laddad: ${STATIC_OWNERSHIP.count} fastigheter (genererad ${data.generated?.slice(0, 10)}).`);
    if (typeof redrawLayer === "function") redrawLayer();
    const panelEl = document.getElementById("panel");
    if (panelEl && !panelEl.classList.contains("hidden") && window._currentPanelFeature) {
      renderParcelPanel(window._currentPanelFeature);
    }
  } catch (err) {
    console.info(`[ifound] Ingen ägardata (${err.message}). Flerbostadshus visas som okänd upplåtelseform — det är korrekt beteende, inte ett fel.`);
  }
  return STATIC_OWNERSHIP;
})();

// Manuella rättelser — vinner över både cache och API. Hit läggs felklassningar
// vi upptäcker (t.ex. mittpunkts-spill från grannbyggnader).
const KNOWN_TYPE_OVERRIDES = {
  "MUSEET 1": "Kommersiell",
};

function normParcel(s) { return String(s).toUpperCase().replace(/[^A-ZÅÄÖ0-9]/g, ""); }

// Förklassad statisk fil, genererad av tools/classify-offline.mjs.
// Laddas en gång vid start. Detta är den PRIMÄRA källan — Overpass i
// webbläsaren är bara reserv för fastigheter som saknas här.
let STATIC_TYPES = { types: {}, sources: {}, count: 0 };

// Ett löfte som allt typuppslag väntar på. Utan det hann panelen fråga efter
// en typ innan filen laddats, fick null, och drog igång ett Overpass-anrop
// helt i onödan — vilket är exakt vad konsolloggen visade.
const STATIC_TYPES_READY = (async () => {
  try {
    // Ingen force-cache. Filen uppdateras när klassificeringen körs om, och
    // force-cache gjorde att gamla data satt kvar i webbläsaren efter varje
    // uppdatering. no-cache låter webbläsaren fråga servern om filen ändrats.
    const res = await fetch("types.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data.types || typeof data.types !== "object") throw new Error("oväntat format");
    STATIC_TYPES = { types: data.types, sources: data.sources || {}, count: Object.keys(data.types).length };

    // Normaliserat register så BRITA 1 matchar "BRITA1", "Brita 1" osv.
    STATIC_TYPES.norm = {};
    for (const [k, v] of Object.entries(data.types)) STATIC_TYPES.norm[normParcel(k)] = v;
    STATIC_TYPES.normSrc = {};
    for (const [k, v] of Object.entries(STATIC_TYPES.sources)) STATIC_TYPES.normSrc[normParcel(k)] = v;

    console.log(`[ifound] ✓ Förklassad typdata laddad: ${STATIC_TYPES.count} fastigheter (genererad ${data.generated?.slice(0, 10)}). Overpass behövs inte.`);
    if (typeof redrawLayer === "function") redrawLayer();
  } catch (err) {
    console.warn(`[ifound] ✗ types.json kunde inte laddas (${err.message}). Ligger filen bredvid index.html?`);
  }
  return STATIC_TYPES;
})();

function getKnownType(pid) {
  const st = loadState();
  const label = parcelLabel(pid, st);
  const n = normParcel(label);
  for (const [k, v] of Object.entries(KNOWN_TYPE_OVERRIDES)) {
    if (normParcel(k) === n) return v;
  }
  // Användarrättelser vinner över automatisk klassning. De är nycklade på
  // pid, inte beteckning — rättelsen följer alltså fastigheten även om
  // beteckningen ändras.
  if (st.typeCorrections?.[pid]) return st.typeCorrections[pid];
  // Lantmäteriets byggnadsdata före både gammal klassning och types.json.
  if (PARCEL_TYPES[pid]) return PARCEL_TYPES[pid];
  if (st.buildingTypes?.[pid]) return st.buildingTypes[pid];
  return STATIC_TYPES.norm?.[n] || STATIC_TYPES.types?.[label] || STATIC_TYPES.types?.[pid] || null;
}

// Hur säker är typen? "manuell" och "byggnad" visas rakt av,
// "indikation" och "område" visas med förbehåll.
function getTypeSource(pid) {
  const st = loadState();
  const n = normParcel(parcelLabel(pid, st));
  if (Object.keys(KNOWN_TYPE_OVERRIDES).some(k => normParcel(k) === n)) return TYPE_SOURCE.MANUAL;
  if (st.typeCorrections?.[pid]) return TYPE_SOURCE.MANUAL;
  if (PARCEL_TYPES[pid]) return TYPE_SOURCE.STRONG;   // Lantmäteriets byggnadsdata
  return st.typeSources?.[pid] || STATIC_TYPES.normSrc?.[n] || null;
}

// Användaren rättar typen. Detta är inte bara en UI-finess — rättelserna är
// utsädet till riktig typdata när Supabase kopplas in, och de kommer från de
// personer som faktiskt känner till fastigheten.
function setTypeCorrection(pid, type, name) {
  const st = loadState();
  st.typeCorrections = st.typeCorrections || {};
  if (type) st.typeCorrections[pid] = type; else { delete st.typeCorrections[pid]; _typeLookupDone.delete(pid); }
  saveState(st);
  closeTypePicker();
  toast(type ? `Tack! ${name} är nu märkt som ${type.toLowerCase()}.` : "Rättelsen är borttagen.");
  if (window._currentPanelFeature) renderParcelPanel(window._currentPanelFeature);
}

function openTypePicker(pid, name) {
  const existing = document.getElementById("type-picker-overlay");
  if (existing) existing.remove();
  const current = getKnownType(pid);
  const options = Object.values(PROPERTY_TYPES);

  const overlay = document.createElement("div");
  overlay.id = "type-picker-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(20,20,20,.5);z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:18px;padding:24px;width:100%;max-width:380px;font-family:var(--font-body);box-shadow:0 24px 64px rgba(0,0,0,.2);">
      <div style="font-family:var(--font-display);font-size:18px;font-weight:500;color:var(--ink);margin-bottom:5px;">Vad är det här för fastighet?</div>
      <div style="font-size:13px;color:var(--ink-soft);line-height:1.6;margin-bottom:16px;">
        Vi gissar utifrån öppna kartdata, och ibland blir det fel. Känner du till ${name} får du gärna rätta oss.
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">
        ${options.map(o => `
          <button onclick="setTypeCorrection('${pid.replace(/'/g,"\\'")}','${o}','${name.replace(/'/g,"\\'")}')"
            style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;cursor:pointer;font-family:var(--font-body);font-size:13.5px;font-weight:${o===current?'600':'500'};
            background:${o===current?'var(--green-100)':'var(--surface-2)'};color:${o===current?'var(--green-800)':'var(--ink)'};
            border:1px solid ${o===current?'var(--green-600)':'transparent'};">
            ${o}${o===current?' <span style="float:right;">✓</span>':''}
          </button>
        `).join("")}
      </div>
      <button onclick="closeTypePicker()" style="width:100%;margin-top:12px;padding:11px;border-radius:10px;border:0.5px solid var(--hairline);background:transparent;color:var(--ink-soft);font-size:13px;font-family:var(--font-body);cursor:pointer;">Avbryt</button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeTypePicker(); });
}

function closeTypePicker() {
  const el = document.getElementById("type-picker-overlay");
  if (el) el.remove();
}

// Upplåtelseform för en fastighet, eller null när vi inte vet.
// VI GISSAR ALDRIG utifrån byggnadstyp. Ett flerbostadshus kan lika gärna
// vara en hyresfastighet, och att kalla en hyresvärds hus för
// bostadsrättsförening är fel på ett sätt användaren märker direkt.
function getOwnershipForm(pid) {
  const n = normParcel(parcelLabel(pid));
  for (const [k, v] of Object.entries(KNOWN_OWNERSHIP)) {
    if (normParcel(k) === n) return v.form || null;
  }
  const hit = STATIC_OWNERSHIP.norm?.[n];
  return hit?.form || null;
}

function getOwnerName(pid) {
  const n = normParcel(parcelLabel(pid));
  for (const [k, v] of Object.entries(KNOWN_OWNERSHIP)) {
    if (normParcel(k) === n) return v.owner || null;
  }
  return STATIC_OWNERSHIP.norm?.[n]?.owner || null;
}

function isBrfParcel(pid) {
  return getOwnershipForm(pid) === OWNERSHIP_FORMS.BRF;
}

function isRentalParcel(pid) {
  const f = getOwnershipForm(pid);
  return f === OWNERSHIP_FORMS.HYRES || f === OWNERSHIP_FORMS.ALLMANNYTTA;
}

// Flerbostadshus oavsett upplåtelseform. Det är DENNA som ska styra sådant
// som gäller huset snarare än ägandet: att avstyckning inte är relevant, att
// intresse gäller hela huset, att statistiken heter "vill bo här".
function isMultiDwelling(pid) {
  return getKnownType(pid) === PROPERTY_TYPES.FLERBO;
}

// =========================
// BYGGNADSTYP — klassificering med fallback-kedja
//
// Källa i prototypen: OpenStreetMap. Den RIKTIGA källan är typkod från
// Fastighetstaxeringsregistret (220 småhusenhet, 320 hyreshusenhet,
// 800 specialenhet, 325 kontor/handel osv). Den är licensierad och kopplas
// in via Supabase — se TYPE_SOURCE nedan för hur data flaggas.
//
// Kedjan, i prioritetsordning:
//   1. Manuell rättelse (KNOWN_TYPE_OVERRIDES eller användarrättelse)
//   2. Starka OSM-taggar på byggnad (amenity/office/shop/building)
//   3. Svaga signaler (våningsantal, antal lägenheter, adresspunkter)
//   4. Omgivande markanvändning (landuse) — täcker building=yes och tomma tomter
//   5. "Obebyggd tomt" om ingen byggnad hittades men marken är känd
//   6. Okänd — visas som sådan, med möjlighet för användaren att rätta
// =========================

const PROPERTY_TYPES = {
  SMAHUS:   "Villa/Småhus",
  FLERBO:   "Flerbostadshus",
  SAMHALLE: "Samhällsfastighet",
  KOMMERS:  "Kommersiell",
  OBEBYGGD: "Obebyggd tomt",
  // Nya sedan typerna kommer ur Lantmäteriets byggnadsdata. Namnen måste vara
  // exakt desamma som i lm.fastighet_typ, annars känns de inte igen.
  GARD:     "Gård / Lantbruk",
  MARK:     "Obebyggd mark",
  AKER:     "Åker- eller skogsmark",
  GARAGE:   "Garage eller förråd",
};

// Hur säker klassningen är — styr om vi visar den rakt av eller med förbehåll.
const TYPE_SOURCE = { MANUAL: "manuell", STRONG: "byggnad", WEAK: "indikation", LANDUSE: "område", GRANNE: "grannskap" };

// Höj denna vid varje ändring i klassificeringslogiken — den ogiltigförklarar
// cachade resultat på alla enheter så att förbättringar faktiskt slår igenom.
const CLASSIFIER_VERSION = 5;

// Ort som ges företräde i sökningen. Sätt till null när kartdata täcker fler
// orter — sökningen fungerar i hela Sverige oavsett, detta styr bara vad som
// prioriteras vid tvetydiga sökningar ("Storgatan" finns i varje stad).
const SEARCH_BIAS = "Helsingborg";
const PREFETCH_FLAG = "ifound_osm_prefetch_ok_v" + CLASSIFIER_VERSION;

function classifyOsmTags(tagsList) {
  if (!tagsList || !tagsList.length) return null;

  const has = (fn) => tagsList.some(fn);
  const num = (t, k) => parseInt(t[k] || "", 10) || 0;

  // --- 2. Starka signaler ---------------------------------------------------
  // Samhällsfastighet: skola, vård, omsorg, myndighet. Prövas först eftersom
  // en skola ofta ÄVEN har building=yes och annars skulle bli feltolkad.
  const samhalleAmenity = ["school","kindergarten","childcare","university","college","hospital",
                           "clinic","doctors","nursing_home","social_facility","townhall","courthouse",
                           "police","fire_station","library","community_centre","place_of_worship",
                           "public_building","prison"];
  const samhalleBuilding = ["school","kindergarten","hospital","university","civic","government",
                            "public","church","chapel","fire_station","train_station"];
  if (has(t => samhalleAmenity.includes((t.amenity || "").toLowerCase())) ||
      has(t => samhalleBuilding.includes((t.building || "").toLowerCase())) ||
      has(t => t.healthcare || t.government)) {
    return { type: PROPERTY_TYPES.SAMHALLE, source: TYPE_SOURCE.STRONG };
  }

  const flerboBuilding = ["apartments","residential","dormitory","terrace"];
  if (has(t => flerboBuilding.includes((t.building || "").toLowerCase()))) {
    return { type: PROPERTY_TYPES.FLERBO, source: TYPE_SOURCE.STRONG };
  }

  const kommersBuilding = ["retail","commercial","office","industrial","warehouse","supermarket",
                           "kiosk","hotel","hangar","service"];
  if (has(t => kommersBuilding.includes((t.building || "").toLowerCase())) ||
      has(t => t.shop || t.office || t.craft || t.industrial) ||
      has(t => ["hotel","motel","hostel","guest_house"].includes((t.tourism || "").toLowerCase()))) {
    return { type: PROPERTY_TYPES.KOMMERS, source: TYPE_SOURCE.STRONG };
  }

  const smahusBuilding = ["house","detached","semidetached_house","bungalow","villa","farm",
                          "farmhouse","cabin","static_caravan","houseboat"];
  if (has(t => smahusBuilding.includes((t.building || "").toLowerCase()))) {
    return { type: PROPERTY_TYPES.SMAHUS, source: TYPE_SOURCE.STRONG };
  }

  // --- 3. Svaga signaler ----------------------------------------------------
  // Här fångas building=yes, som tidigare kastades bort helt.
  // Tre våningar eller fler, eller flera lägenheter, betyder i praktiken
  // flerbostadshus i svensk bebyggelse.
  if (has(t => num(t, "building:flats") >= 3)) {
    return { type: PROPERTY_TYPES.FLERBO, source: TYPE_SOURCE.WEAK };
  }
  if (has(t => num(t, "building:levels") >= 3)) {
    return { type: PROPERTY_TYPES.FLERBO, source: TYPE_SOURCE.WEAK };
  }
  // Många separata adresspunkter på samma tomt pekar också mot flerbostadshus
  const addrCount = tagsList.filter(t => t["addr:housenumber"]).length;
  if (addrCount >= 4) {
    return { type: PROPERTY_TYPES.FLERBO, source: TYPE_SOURCE.WEAK };
  }
  // building=yes med 1–2 våningar: nästan alltid småhus
  if (has(t => (t.building || "").toLowerCase() === "yes")) {
    const levels = Math.max(...tagsList.map(t => num(t, "building:levels")));
    if (levels > 0 && levels <= 2) {
      return { type: PROPERTY_TYPES.SMAHUS, source: TYPE_SOURCE.WEAK };
    }
  }
  // building=yes helt utan våningsuppgift är vanligast av allt i svensk OSM.
  // Den lämnas medvetet oklassad här så att markanvändning och grannskap får
  // avgöra — de källorna är bättre än en ren gissning.
  return null;
}

// --- 4. Markanvändning som sista utväg ------------------------------------
function classifyLanduse(tags) {
  const lu = (tags.landuse || "").toLowerCase();
  const am = (tags.amenity || "").toLowerCase();
  if (["school","kindergarten","hospital","university","college"].includes(am) ||
      ["religious","cemetery"].includes(lu)) {
    return { type: PROPERTY_TYPES.SAMHALLE, source: TYPE_SOURCE.LANDUSE };
  }
  if (["retail","commercial","industrial"].includes(lu)) {
    return { type: PROPERTY_TYPES.KOMMERS, source: TYPE_SOURCE.LANDUSE };
  }
  // landuse=residential säger BARA att området är bostäder — inte om det är
  // villor eller flerbostadshus. Helsingborgs centrum är residential rakt
  // igenom, och den här raden gjorde tidigare varje otaggat kvartershus till
  // en villa. Bostadsmark lämnas därför oklassad och får avgöras av
  // grannskapsomröstningen i stället.
  if (lu === "allotments") {
    return { type: PROPERTY_TYPES.SMAHUS, source: TYPE_SOURCE.LANDUSE };
  }
  return null;
}

// Bakåtkompatibel wrapper — äldre anrop förväntar sig bara en sträng
function classifyOsmBuildings(tagsList) {
  const r = classifyOsmTags(tagsList);
  return r ? r.type : null;
}

// Areabaserad bedömning. Fungerar HELT utan nätverk och är sista utvägen när
// OSM saknar användbara taggar. En bebyggd tomt på 200–3000 kvm i tätort är i
// svensk bebyggelse nästan undantagslöst ett småhus.
function areaToNumber(v) {
  if (v == null) return null;
  const n = parseFloat(String(v).replace(/\s/g, "").replace(",", "."));
  return isFinite(n) ? n : null;
}
function classifyByArea(areaM2, buildingCount, urban) {
  if (!areaM2) return null;
  if (buildingCount === 0) return null;          // tomt utan byggnad — inte vår gissning
  if (areaM2 < 150) return null;                 // för litet: garage, transformator, komplement

  // Stadskvarter: gissa ALDRIG villa. Tomterna i Helsingborgs centrum är
  // 200–1300 kvm med en till tre byggnadspunkter, alltså exakt samma profil
  // som en villatomt. Skillnaden syns bara på omgivningen. Utan den här
  // spärren blev MINERVA 32, DELFINEN 15, KULLEN VÄSTRA 50, MAGNUS STENBOCK 7
  // och JOHN ERICSSON 26 klassade som Villa/Småhus.
  if (urban) return null;

  // Taket sänkt från 3000 till 2000 kvm. Över det är en ensam byggnad i tätort
  // oftare något annat än ett småhus, och gissningen är inte värd felet.
  if (areaM2 <= 2000 && buildingCount <= 3) {
    return { type: PROPERTY_TYPES.SMAHUS, source: TYPE_SOURCE.WEAK };
  }
  return null;                                   // stort eller tätbebyggt: vågar inte gissa
}

// Ligger tomten i ett stadskvarter? Avgörs av vad grannarna redan klassats
// som via STARKA signaler. Ett par flerbostadshus eller kommersiella lokaler
// inom ett kvarters avstånd betyder att området inte är villabebyggelse.
// Ingen nätverkstrafik — allt räknas ur data vi redan har.
function isUrbanContext(c, classified) {
  // Grovt gradmått som i grannskapsomröstningen: ~90 m på denna breddgrad.
  const R2 = 0.0010 ** 2;
  let near = 0, urbanHits = 0;
  for (const o of classified) {
    const d = (o.c[0] - c[0]) ** 2 + (o.c[1] - c[1]) ** 2;
    if (d > R2) continue;
    near++;
    if (o.type === PROPERTY_TYPES.FLERBO || o.type === PROPERTY_TYPES.KOMMERS) urbanHits++;
  }
  return urbanHits >= 2 || (near >= 6 && urbanHits >= 1);
}

// Tomtens mittpunkt (räcker för att testa mot markanvändningspolygoner)
function parcelCentroid(feature) {
  const g = feature?.geometry;
  const coords = g?.type === "Polygon" ? g.coordinates[0]
               : g?.type === "MultiPolygon" ? g.coordinates[0][0] : null;
  if (!coords || !coords.length) return null;
  let x = 0, y = 0;
  for (const c of coords) { x += c[0]; y += c[1]; }
  return [x / coords.length, y / coords.length];
}

const _pendingTypeLookups = {};
// Tomter vi redan försökt slå upp — spärr mot upprepade omrenderingar
const _typeLookupDone = new Set();

// Delad Overpass-hämtning: spegeln först (overpass-api.de är onåbar från vissa nät),
// snabb timeout (6s) så döda servrar inte hänger.
let _overpassFailures = 0;
let _overpassGivenUp = false;
async function overpassFetch(query, timeoutMs = 6000) {
  if (_overpassFailures >= 2) return null; // Overpass onåbar från detta nät — sluta försöka denna session
  const endpoints = [
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
  ];
  for (const url of endpoints) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        method: "POST",
        body: "data=" + encodeURIComponent(query),
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (!res.ok) { console.warn("[ifound] Overpass svarade", res.status, "från", url); continue; }
      _overpassFailures = 0; // en server svarar — nollställ
      return await res.json();
    } catch (e) {
      clearTimeout(timer);
      console.warn("[ifound] Overpass-anrop misslyckades mot", url, e.name === "AbortError" ? `(timeout ${timeoutMs/1000}s)` : e);
    }
  }
  _overpassFailures++;
  if (_overpassFailures >= 2 && !_overpassGivenUp) {
    _overpassGivenUp = true;
    console.warn("[ifound] Overpass onåbar från webbläsaren (CORS/timeout) — typuppslag avstängda för sessionen. Kör tools/classify-offline.mjs och lägg types.json bredvid index.html.");
  }
  return null;
}

// Punkt-i-polygon (ray casting) för att matcha byggnaders mittpunkt mot tomter
function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}
function featureContainsPoint(feature, lon, lat) {
  const g = feature?.geometry;
  if (!g) return false;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
  return polys.some(p => p[0] && pointInRing(lon, lat, p[0]));
}

// =========================
// ENGÅNGS-FÖRKLASSNING: en enda stor Overpass-fråga för HELA kartområdet,
// körs en gång per enhet i bakgrunden (25s timeout — ingen väntar på den).
// Lyckas den är varje tomt klassad för alltid. Detta är prototypversionen av
// den riktiga lösningen: förberäknad data i Supabase.
// =========================
let _prefetchBusy = false;
let _prefetchAttempts = 0;
async function prefetchBuildingTypesInView() {
  if (!lastGeoJson || _prefetchBusy) return;
  // Versionerad flagga: höj CLASSIFIER_VERSION när klassificeringslogiken ändras,
  // annars kör befintliga enheter aldrig om och sitter kvar på gamla resultat.
  if (localStorage.getItem(PREFETCH_FLAG)) return; // redan klart med denna logikversion

  // Har vi förklassad data behövs ingen Overpass-körning alls.
  await STATIC_TYPES_READY;
  if (STATIC_TYPES.count > 0) {
    console.log("[ifound] Statisk typdata finns — hoppar över Overpass-klassning.");
    return;
  }
  if (_prefetchAttempts >= 3) return; // ge upp för sessionen — Overpass onåbar från detta nät
  const lastTry = parseInt(localStorage.getItem("ifound_osm_prefetch_at") || "0", 10);
  if (Date.now() - lastTry < 120000) return; // max ett försök per 2 min
  localStorage.setItem("ifound_osm_prefetch_at", String(Date.now()));
  _prefetchAttempts++;
  _prefetchBusy = true;

  try {
    // Bbox över hela det laddade tomtlagret
    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    for (const f of (lastGeoJson.features || [])) {
      const coords = f?.geometry?.type === "Polygon" ? f.geometry.coordinates[0]
                   : f?.geometry?.type === "MultiPolygon" ? f.geometry.coordinates[0][0] : null;
      if (!coords) continue;
      for (const c of coords) {
        if (c[0] < minLon) minLon = c[0]; if (c[0] > maxLon) maxLon = c[0];
        if (c[1] < minLat) minLat = c[1]; if (c[1] > maxLat) maxLat = c[1];
      }
    }
    if (!isFinite(minLon)) return;
    const bbox = [minLat, minLon, maxLat, maxLon].join(",");

    console.log("[ifound] Engångsklassning av hela området startar (kan ta upp till 30s i bakgrunden)...");
    const query = `[out:json][timeout:25];(way["building"](${bbox});relation["building"](${bbox}););out center tags;`;
    const data = await overpassFetch(query, 30000);
    if (!data) { console.warn("[ifound] Engångsklassning misslyckades — nytt försök om 2 min"); return; }

    // ALLA taggar behålls, inklusive building=yes. Tidigare filtrerades yes bort,
    // vilket är den vanligaste taggen i svensk OSM — det var därför de flesta
    // fastigheter aldrig fick någon typ.
    const buildings = (data.elements || [])
      .map(e => ({ lon: e.center?.lon, lat: e.center?.lat, tags: e.tags || {} }))
      .filter(x => x.lon && x.lat && x.tags.building);
    const buildingsOk = buildings.length > 0;
    console.log("[ifound]", buildings.length, "byggnader hämtade för hela området");

    // Markanvändning som fallback för tomter utan användbar byggnadstagg.
    // Betydligt färre objekt än byggnader, så full geometri är rimligt här.
    let landuse = [];
    const luQuery = `[out:json][timeout:25];(way["landuse"](${bbox});way["amenity"~"^(school|kindergarten|hospital|university|college)$"](${bbox}););out geom tags;`;
    const luData = await overpassFetch(luQuery, 30000);
    if (luData) {
      landuse = (luData.elements || [])
        .filter(e => e.geometry && e.geometry.length > 2)
        .map(e => ({ tags: e.tags || {}, ring: e.geometry.map(g => [g.lon, g.lat]) }));
      console.log("[ifound]", landuse.length, "markanvändningsområden hämtade");
    }
    if (!buildings.length && !landuse.length) return;

    const s = loadState();
    s.buildingTypes = s.buildingTypes || {};
    let updated = 0;
    // Areagissningen skjuts upp till EFTER grannskapsomröstningen. Tidigare
    // skrev den in "Villa/Småhus" direkt, vilket gjorde tomten klassad — och
    // omröstningen hoppar över redan klassade tomter. Den svagaste signalen
    // i kedjan hann alltså blockera den näst starkaste.
    const areaCandidates = [];
    // Samma sak för tomter utan byggnadsträff: en tom fastighet mitt i ett
    // kvarter är nästan alltid en huskropp som delas med grannen, medan en
    // tom fastighet i villabebyggelse verkligen är obebyggd. Skillnaden går
    // bara att se när grannarna är klassade, alltså efter första passet.
    const emptyCandidates = [];

    for (const f of (lastGeoJson.features || [])) {
      const pid = getParcelId(f);
      if (s.buildingTypes[pid]) continue;
      const coords = f?.geometry?.type === "Polygon" ? f.geometry.coordinates[0]
                   : f?.geometry?.type === "MultiPolygon" ? f.geometry.coordinates[0][0] : null;
      if (!coords) continue;
      let fMinLon = Infinity, fMaxLon = -Infinity, fMinLat = Infinity, fMaxLat = -Infinity;
      for (const c of coords) {
        if (c[0] < fMinLon) fMinLon = c[0]; if (c[0] > fMaxLon) fMaxLon = c[0];
        if (c[1] < fMinLat) fMinLat = c[1]; if (c[1] > fMaxLat) fMaxLat = c[1];
      }
      const inParcel = buildings.filter(bd =>
        bd.lon >= fMinLon && bd.lon <= fMaxLon && bd.lat >= fMinLat && bd.lat <= fMaxLat &&
        featureContainsPoint(f, bd.lon, bd.lat)
      );

      let result = inParcel.length ? classifyOsmTags(inParcel.map(bd => bd.tags)) : null;

      // Fallback: vilken markanvändning ligger tomtens mittpunkt i?
      if (!result) {
        const c = parcelCentroid(f);
        if (c) {
          const hit = landuse.find(lu => pointInRing(c[0], c[1], lu.ring));
          if (hit) result = classifyLanduse(hit.tags);
        }
      }

      // Areabaserad bedömning sparas till sist — se kommentaren vid
      // areaCandidates. Här registreras bara att tomten är en kandidat.
      if (!result && inParcel.length) {
        const a = areaToNumber(getParcelMeta(f)?.area);
        if (a) areaCandidates.push({ pid, f, area: a, count: inParcel.length });
      }

      // Ingen byggnad alls är i sig ett svar — men BARA om byggnadsfrågan
      // faktiskt lyckades, och BARA utanför stadskvarter. Byggnader hämtas som
      // mittpunkter (out center). En huskropp som löper över flera fastigheter
      // har en enda mittpunkt, så grannfastigheterna i samma kvarter ser tomma
      // ut trots att de bär samma hus. Prövas därför senare, mot omgivningen.
      if (!result && !inParcel.length && buildingsOk) {
        emptyCandidates.push({ pid, f });
      }

      if (result) {
        s.buildingTypes[pid] = result.type;
        s.typeSources = s.typeSources || {};
        s.typeSources[pid] = result.source;
        updated++;
      }
    }

    // --- 5. Grannskapsomröstning ------------------------------------------
    // building=yes utan våningsuppgift är den vanligaste taggen i svensk OSM och
    // säger ingenting i sig. Men en oklassad tomt omgiven av småhus ÄR i praktiken
    // ett småhus. Vi röstar utifrån de närmaste klassade grannarna.
    const classified = [];
    for (const f of (lastGeoJson.features || [])) {
      const pid = getParcelId(f);
      const t = s.buildingTypes[pid];
      if (!t || t === PROPERTY_TYPES.OBEBYGGD) continue;
      const c = parcelCentroid(f);
      if (c) classified.push({ c, type: t });
    }

    // --- 4b. Obebyggd tomt, men bara där det är trovärdigt ------------------
    // Utanför stadskvarter: ingen byggnad betyder obebyggd. Beslutet tas HÄR,
    // före omröstningen, så att en riktig tomt inte röstas bort av sina
    // bebyggda grannar — tomter är dessutom det mest värdefulla vi visar.
    // I stadskvarter lämnas fastigheten oklassad och får gå till omröstning,
    // som brukar landa rätt på flerbostadshus eller kommersiellt.
    let empty = 0, sharedWall = 0;
    for (const cand of emptyCandidates) {
      const c = parcelCentroid(cand.f);
      if (c && isUrbanContext(c, classified)) { sharedWall++; continue; }
      s.buildingTypes[cand.pid] = PROPERTY_TYPES.OBEBYGGD;
      s.typeSources = s.typeSources || {};
      s.typeSources[cand.pid] = TYPE_SOURCE.LANDUSE;
      empty++;
    }

    let voted = 0;
    if (classified.length > 1500) console.log("[ifound] Hoppar över grannskapsomröstning —", classified.length, "klassade fastigheter är för många för att rösta synkront.");
    // O(n²) — med tusentals fastigheter låser den fliken helt. Vi kör den
    // bara när mängden är hanterbar; annars räcker de andra stegen.
    const VOTE_LIMIT = 1500;
    if (classified.length >= 8 && classified.length <= VOTE_LIMIT) {
      for (const f of (lastGeoJson.features || [])) {
        const pid = getParcelId(f);
        if (s.buildingTypes[pid]) continue;
        const c = parcelCentroid(f);
        if (!c) continue;

        // Endast grannar inom ~300 m får rösta. Utan denna spärr hämtade
        // omröstningen röster från flerbostadshus flera kvarter bort, vilket
        // gjorde den verkningslös i just villaområden.
        const MAX_D2 = 0.0035 ** 2; // ~300 m i grader på denna breddgrad
        const near = classified
          .map(o => ({ type: o.type, d: (o.c[0]-c[0])**2 + (o.c[1]-c[1])**2 }))
          .filter(o => o.d <= MAX_D2)
          .sort((a, b) => a.d - b.d)
          .slice(0, 8);
        if (near.length < 4) continue;

        const votes = {};
        for (const n of near) votes[n.type] = (votes[n.type] || 0) + 1;
        const [winner, count] = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];

        // Krav på tydlig majoritet (minst 70%) — annars är området blandat
        if (count / near.length >= 0.7) {
          s.buildingTypes[pid] = winner;
          s.typeSources = s.typeSources || {};
          s.typeSources[pid] = TYPE_SOURCE.GRANNE;
          voted++;
        }
      }
    }

    // --- 6. Areagissning, allra sist och bara utanför stadskvarter ---------
    let byArea = 0, urbanSkipped = 0;
    for (const cand of areaCandidates) {
      if (s.buildingTypes[cand.pid]) continue;      // omröstningen hann före — bra
      const c = parcelCentroid(cand.f);
      const urban = c ? isUrbanContext(c, classified) : false;
      const result = classifyByArea(cand.area, cand.count, urban);
      if (result) {
        s.buildingTypes[cand.pid] = result.type;
        s.typeSources = s.typeSources || {};
        s.typeSources[cand.pid] = result.source;
        byArea++;
      } else if (urban) {
        urbanSkipped++;                              // lämnas okänd — användaren kan rätta
      }
    }

    saveState(s);
    localStorage.setItem(PREFETCH_FLAG, "1");
    console.log(`[ifound] Klart! ${updated} klassade från kartdata, ${empty} obebyggda, ${voted} via grannskap, ${byArea} via area. Lämnade okända i stadskvarter: ${urbanSkipped} (areagissning) + ${sharedWall} (delad huskropp). Logikversion ${CLASSIFIER_VERSION}.`);

    // Uppdatera öppen panel om dess tomt just fick en klassning
    const panelEl = document.getElementById("panel");
    if (panelEl && !panelEl.classList.contains("hidden") && window._currentPanelFeature) {
      const openPid = getParcelId(window._currentPanelFeature);
      if (s.buildingTypes[openPid]) renderParcelPanel(window._currentPanelFeature);
    }
  } finally {
    _prefetchBusy = false;
  }
}

async function detectBuildingType(feature, pid) {
  // Vänta in den statiska filen först. Finns typen där behövs inget nätverk.
  await STATIC_TYPES_READY;
  if (STATIC_TYPES.count > 0) {
    return getKnownType(pid);   // saknas den i filen har vi ändå inget bättre svar
  }
  const state = loadState();
  const cached = (state.buildingTypes || {})[pid];
  if (cached) return cached; // bara lyckade klassningar är slutgiltiga — null försöks om
  if (_pendingTypeLookups[pid]) return _pendingTypeLookups[pid]; // uppslag pågår redan

  const lookup = (async () => {
    try {
      // Bygg bbox från tomtens polygon
      const coords = feature?.geometry?.type === "Polygon" ? feature.geometry.coordinates[0]
                   : feature?.geometry?.type === "MultiPolygon" ? feature.geometry.coordinates[0][0]
                   : null;
      if (!coords || coords.length < 3) return null;
      const lons = coords.map(c => c[0]), lats = coords.map(c => c[1]);
      const bbox = [Math.min(...lats), Math.min(...lons), Math.max(...lats), Math.max(...lons)].join(",");

      const query = `[out:json][timeout:10];(way["building"](${bbox});relation["building"](${bbox}););out tags 20;`;
      console.log("[ifound] OSM-uppslag för", pid, "bbox:", bbox);

      const data = await overpassFetch(query);
      if (!data) return null;

      const tagsList = (data.elements || []).map(e => e.tags || {});
      console.log("[ifound] OSM-byggnader på", pid, ":", tagsList.map(t => t.building));
      const res = classifyOsmTags(tagsList);
      const type = res ? res.type : null;
      if (res) {
        const st = loadState();
        st.typeSources = st.typeSources || {};
        st.typeSources[pid] = res.source;
        saveState(st);
      }
      console.log("[ifound] Klassning för", pid, "→", type);

      if (type) {
        const s = loadState();
        s.buildingTypes = s.buildingTypes || {};
        s.buildingTypes[pid] = type;
        saveState(s);
      }
      return type;
    } catch (err) {
      console.warn("[ifound] Kunde inte hämta byggnadstyp:", err);
      return null;
    } finally {
      delete _pendingTypeLookups[pid];
    }
  })();

  _pendingTypeLookups[pid] = lookup;
  return lookup;
}

function renderParcelPanel(feature) {
  // Skydd mot renderingsloop. Anropar något i panelen renderParcelPanel igen
  // medan den redan renderar, avbryts det andra anropet i stället för att
  // låsa fliken. Räknaren nollställs alltid i finally.
  if (_panelRenderDepth > 0) {
    console.warn("[ifound] renderParcelPanel anropade sig själv — avbryter för att undvika loop.");
    return;
  }
  _panelRenderDepth++;
  try {
  return _renderParcelPanelInner(feature);
  } finally { _panelRenderDepth--; }
}

let _panelRenderDepth = 0;

function _renderParcelPanelInner(feature) {
  const state = loadState();
  const pid = getParcelId(feature);
  const name = prettyName(feature);
  // Besökar-/ägarläget togs bort 30 nov 2026 — det var svårt att förstå.
  // Panelen är alltid densamma; "Är det här ditt hus?" finns i den.
  const mode = "visitor";
  const meta = getParcelMeta(feature);
  const _g = GILLANDE[pid];
  const likes = _g ? _g.antal : 0;   // siffran kommer bara från servern
  const _i = INTRESSE[pid];
  const interests = _i ? _i.antal : 0;   // siffran kommer bara från servern
  const isOwner = state.ownerParcelId === pid;
  const iLiked = _g ? _g.jag : !!state.myLikes?.[pid];
  window._panelPid = pid;
  if (!_gillandeHamtat.has(pid) || !_intresseHamtat.has(pid)) {
    _gillandeHamtat.add(pid); _intresseHamtat.add(pid);
    Promise.all([hamtaGillanden([pid]), hamtaIntressen([pid])]).then(() => {
      if (!GILLANDE[pid] || !INTRESSE[pid]) return;   // misslyckad hämtning: ingen omritning, ingen loop
      if (window._panelPid === pid && document.getElementById("likeBtn")) renderParcelPanel(feature);
    });
  }
  const iInterested = _i ? _i.jag : !!state.myInterests?.[pid];
  const iFollow = !!state.myFollows?.[pid];
  // TVÅ SKILDA FRÅGOR, med avsikt hållna isär:
  //   isMulti — är det ett flerbostadshus? styr vad som är relevant för HUSET
  //   ownForm — vem äger det? styr vad vi vågar PÅSTÅ om ägandet
  // Att blanda ihop dem gjorde att Helsingborgshems hyresfastighet
  // presenterades som bostadsrättsförening.
  const isMulti = isMultiDwelling(pid);
  const ownForm = getOwnershipForm(pid);
  const isBrf = ownForm === OWNERSHIP_FORMS.BRF;
  const isRental = isRentalParcel(pid);
  const ownerName = getOwnerName(pid);

  // Etikett som bara säger så mycket som vi faktiskt vet.
  const formLabel = isBrf ? "Bostadsrättsförening"
                  : isRental ? "Hyresfastighet"
                  : isMulti ? "Flerbostadshus"
                  : "Fastighet";

  rememberParcelName(pid, name);
  const _c = parcelCentroid(feature);
  rememberParcelMeta(pid, {
    area: areaToNumber(meta?.area),
    lat: _c ? _c[1] : null,
    lon: _c ? _c[0] : null,
  });

  // Adressen hämtas en gång per fastighet och sparas. Är den inte hämtad än
  // ritas panelen utan raden, och görs om när svaret kommit.
  const panelAdress = (state.parcelAddresses || {})[pid] || null;
  if (state.parcelAddresses?.[pid] === undefined) {
    queueAddressLookup(pid, _c ? _c[1] : null, _c ? _c[0] : null, (id) => {
      if (window._currentPanelPid === id && window._currentPanelFeature) {
        renderParcelPanel(window._currentPanelFeature);
      }
    });
  }

  const detectedType = getKnownType(pid);
  // Typraden ska ALDRIG vara tom. Vet vi inte säger vi det, och ber om hjälp.
  const rawTyp = detectedType || (meta.typ && meta.typ !== "-" ? meta.typ : null);
  const typValue = ownForm ? PROPERTY_TYPES.FLERBO : rawTyp;
  const typSource = ownForm ? TYPE_SOURCE.MANUAL : getTypeSource(pid);
  const uncertain = typValue && [TYPE_SOURCE.WEAK, TYPE_SOURCE.LANDUSE, TYPE_SOURCE.GRANNE].includes(typSource);
  const escName = String(name).replace(/'/g, "\\'");

  const typCell = typValue
    ? `<strong id="parcelTypeValue" style="display:inline-flex;align-items:center;gap:5px;">
         ${typValue}${uncertain ? '<i class="ti ti-help-circle" title="Uppskattad utifrån kartdata" style="font-size:13px;color:var(--ink-muted);"></i>' : ''}
       </strong>`
    : `<button onclick="openTypePicker('${pid.replace(/'/g, "\\'")}','${escName}')"
         style="background:none;border:none;padding:0;cursor:pointer;font-family:var(--font-body);font-size:13px;font-weight:500;color:var(--green-600);text-decoration:underline;">
         Okänd — hjälp oss?
       </button>`;

  const metaRows = `
    <div class="panel-meta-row"><span>Beteckning</span><strong>${formatValue(meta.beteckning)}</strong></div>
    ${panelAdress ? `<div class="panel-meta-row"><span>Adress</span><strong style="font-family:var(--font-body);font-weight:500;letter-spacing:0;">${panelAdress}</strong></div>` : ''}
    <div class="panel-meta-row"><span>Typ</span>${typCell}</div>
    <div class="panel-meta-row"><span>Area</span><strong>${formatValue(meta.area)}</strong></div>

    ${typValue ? `<div style="text-align:right;padding:5px 2px 0;">
      <button onclick="openTypePicker('${pid.replace(/'/g, "\\'")}','${escName}')"
        style="background:none;border:none;padding:2px;cursor:pointer;font-family:var(--font-body);font-size:11px;color:var(--ink-muted);text-decoration:underline;">
        ${uncertain ? "Stämmer inte typen?" : "Rätta typen"}
      </button>
    </div>` : ''}
  `;

  // Hämta byggnadstyp från OSM i bakgrunden om okänd; rendera om ifall panelen fortfarande visar samma tomt
  window._currentPanelPid = pid;
  window._currentPanelFeature = feature;
  // Kolla mot getKnownType, inte bara den lokala cachen. Annars ansågs typen
  // saknas trots att den fanns i types.json, uppslaget svarade synkront, och
  // panelen renderade om sig i all oändlighet.
  if (!ownForm && !typValue && !_typeLookupDone.has(pid)) {
    _typeLookupDone.add(pid);   // en gång per tomt och session — aldrig en loop
    detectBuildingType(feature, pid).then(type => {
      if (!type) return;
      if (window._currentPanelPid !== pid) return; // användaren har klickat vidare
      const panelEl = document.getElementById("panel");
      if (panelEl && !panelEl.classList.contains("hidden")) renderParcelPanel(feature);
    });
  }

  const statsHtml = `
    <div class="panel-stats">
      <div class="panel-stat"><div class="panel-stat-value">${likes}</div><div class="panel-stat-label">Gillar</div></div>
      <div class="panel-stat"><div class="panel-stat-value">${interests}</div><div class="panel-stat-label">${isMulti ? "Vill bo här" : "Intresserade"}</div></div>
    </div>
  `;

  if (mode === "owner") {
    openPanel(`
      <button class="panel-close" id="closePanelBtn">✕</button>
      <div class="panel-eyebrow">Ägarläge</div>
      <div class="panel-name">${name}</div>
      <div class="panel-mode">${isOwner
        ? (state.claimStatus === "verified" ? "Du är verifierad ägare till fastigheten." : "Din ansökan granskas — oftast inom 24 timmar.")
        : "Äger du fastigheten? Ansök om att koppla den till ditt konto."}</div>
      <div class="panel-meta">${metaRows}</div>
      <div class="panel-actions">
        <button id="setMineBtn" class="panel-btn ${isOwner ? "active-owner" : ""}">${isOwner
          ? (state.claimStatus === "verified" ? "✓ Min fastighet" : "Väntar på granskning")
          : "Detta är min fastighet"}</button>
      </div>
      ${statsHtml}
    `);
    // Den enda vägen till ägarskap: härifrån öppnas ansökan, med
    // fastigheten redan vald. Inget kopplas förrän admin godkänt.
    document.getElementById("setMineBtn").onclick = () => {
      if (!KONTO) {
        openAuthModal("reg");
        toast("Skapa ett konto för att ansöka om din fastighet.");
        return;
      }
      if (isOwner) { navigate("dashboard"); return; }
      if (state.claimStatus === "verified") {
        toast("Du har redan en godkänd fastighet. Välj Byt fastighet på Min sida först.");
        return;
      }
      openClaimModal({ pid, name });
    };
    document.getElementById("closePanelBtn").onclick = closePanel;
    return;
  }

  // Ägaren på ifound, från servern. Panelen ritas om en gång när svaret
  // kommer — och bara om det kom (misslyckad hämtning: ingen loop).
  const ag = AGARE[pid];
  if (ag === undefined && !_agareHamtat.has(pid)) {
    _agareHamtat.add(pid);
    hamtaAgare([pid]).then(ok => {
      if (!ok) return;
      if (window._panelPid === pid && document.getElementById("likeBtn")) renderParcelPanel(feature);
    });
  }
  const claimedProp = ag || null;

  // Ägarens profil (rubrik, beskrivning, bilder). Hämtas bara där det finns
  // en ägare på ifound; ritas om en gång när svaret kommer.
  if ((ag || isOwner) && !_bostadHamtad.has(pid)) {
    hamtaBostad(pid).then(ok => {
      if (!ok || !BOSTAD[pid]) return;
      if (window._panelPid === pid && document.getElementById("likeBtn")) renderParcelPanel(feature);
    });
  }
  const bo = (ag || isOwner) ? (BOSTAD[pid] || null) : null;
  const panelImg = bo?.bilder?.length ? bildUrl(bo.bilder[0]) : null;

  // FOMO-teaser: fastigheten har aktivitet men är inte claimad — visa det, och gör claim till nyckeln.
  const isClaimed = !!claimedProp || isOwner;
  const hasActivity = likes > 0 || interests > 0;
  const teaserHtml = (!isClaimed && hasActivity) ? `
    <div style="margin-bottom:12px;padding:12px 14px;background:var(--accent-soft);border:0.5px solid rgba(227,19,44,.25);border-radius:11px;">
      <div style="font-size:13px;font-weight:500;color:var(--accent);line-height:1.5;">
        <i class="ti ti-flame" style="font-size:14px;" aria-hidden="true"></i>
        ${isMulti
          ? `${interests > 0 ? interests + " vill bo i det här huset" : likes + " har gillat den här fastigheten"}`
          : `${likes > 0 ? likes + " har gillat den här fastigheten" : interests + " har visat intresse"}`}
      </div>
      <div style="font-size:12px;color:#9A2530;margin-top:3px;line-height:1.5;">
        ${isBrf ? "Sitter du i styrelsen? Föreningen äger fastigheten och kan claima den — enskilda medlemmar kan inte."
         : isRental ? "Äger du fastigheten? Claima den och följ intresset på Min sida."
         : isMulti ? "Äger du fastigheten? Claima den och följ intresset på Min sida."
         : "Är det din? Claima den och följ intresset på Min sida."}
      </div>
      <button id="teaserClaimBtn" style="margin-top:9px;width:100%;padding:8px;border-radius:8px;background:var(--accent);color:#fff;border:none;font-size:12px;font-weight:500;cursor:pointer;font-family:var(--font-body);">
        Claima fastigheten
      </button>
    </div>
  ` : '';

  // Vykort: bara relevant när du visat intresse OCH ägaren inte redan finns på ifound.
  // Är fastigheten claimad får ägaren notisen i appen och behöver inget brev.
  const pcStatus = getPostcardStatus(pid);
  const postcardHtml = (iInterested && !isClaimed) ? (
    pcStatus.sent ? `
      <div style="margin-top:8px;padding:11px 13px;background:#F0FDF4;border:0.5px solid rgba(22,163,74,.25);border-radius:11px;display:flex;gap:9px;align-items:flex-start;">
        <i class="ti ti-mail-check" style="font-size:16px;color:#16a34a;flex-shrink:0;margin-top:1px;" aria-hidden="true"></i>
        <div>
          <div style="font-size:12px;font-weight:500;color:#15803d;">Vykort skickat till ägaren</div>
          <div style="font-size:11px;color:#4b5563;margin-top:2px;line-height:1.5;">Vi meddelar dig om ägaren claimar fastigheten.</div>
        </div>
      </div>
    ` : `
      <div style="margin-top:10px;padding:12px 13px;background:var(--honey-soft);border:0.5px solid rgba(194,98,42,.30);border-radius:11px;">
        <div style="font-size:12px;font-weight:500;color:var(--accent-text);line-height:1.5;">
          <i class="ti ti-alert-circle" style="font-size:13px;" aria-hidden="true"></i>
          Ägaren vet inte om ditt intresse ännu
        </div>
        <div style="font-size:11px;color:#9A6B45;margin-top:3px;line-height:1.5;">
          ${VYKORT_PA
            ? "Fastigheten är inte claimad på ifound. Vi kan skicka ett vykort hem till ägaren och berätta att du finns."
            : "Fastigheten är inte claimad på ifound. Ditt intresse ligger kvar och syns för ägaren om hen går med."}
        </div>
        ${VYKORT_PA ? `<button id="postcardBtn" style="margin-top:9px;width:100%;padding:9px;border-radius:8px;background:var(--accent);color:#fff;border:none;font-size:12px;font-weight:500;cursor:pointer;font-family:var(--font-body);display:flex;align-items:center;justify-content:center;gap:6px;">
          <i class="ti ti-mail-fast" style="font-size:14px;" aria-hidden="true"></i> Uppmärksamma fastighetsägaren
        </button>` : ""}
      </div>
    `
  ) : '';

  const myPhoto = getMyPhoto(pid);
  const headerImg = myPhoto || panelImg;

  openPanel(`
    <button class="panel-close" id="closePanelBtn">✕</button>
    ${headerImg ? `
      <div style="margin:-16px -16px 14px;height:150px;overflow:hidden;border-radius:14px 14px 0 0;position:relative;">
        <img src="${headerImg}" style="width:100%;height:100%;object-fit:cover;display:block;" />
        <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.45) 0%,transparent 58%);"></div>
        <div style="position:absolute;bottom:10px;left:14px;">
          <div style="font-size:10px;font-weight:500;color:rgba(255,255,255,.75);text-transform:uppercase;letter-spacing:.08em;">${myPhoto ? "Din bild" : panelImg ? "Ägarens bild" : formLabel}</div>
          <div style="font-size:16px;font-weight:500;color:#fff;letter-spacing:-.02em;">${name}</div>
        </div>
        ${myPhoto ? `<button onclick="removeMyPhoto('${String(pid).replace(/'/g, "\\'")}'); if(window._currentPanelFeature) renderParcelPanel(window._currentPanelFeature);" title="Ta bort din bild" style="position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:none;background:rgba(0,0,0,.45);color:#fff;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);"><i class="ti ti-trash"></i></button>` : ""}
      </div>
    ` : `
      <div class="panel-eyebrow">${formLabel}</div>
      <div class="panel-name">${name}</div>
    `}
    ${window._focusOrigin && FOCUS_ORIGIN_LABELS[window._focusOrigin] ? `
      <button class="panel-back" onclick="goBackFromFocus()">
        <i class="ti ti-arrow-left"></i> Tillbaka till ${FOCUS_ORIGIN_LABELS[window._focusOrigin]}
      </button>` : ""}
    <div class="panel-mode">${isBrf ? "Gilla och intresse gäller hela föreningen." : isRental ? `Hyresfastighet${ownerName ? " — " + ownerName : ""}. Intresse gäller hela huset.` : isMulti ? "Flerbostadshus — intresse gäller hela huset." : "Gilla eller markera intresse för fastigheten."}</div>
    ${renderRentalVisitorBlock(pid, name, { isOwner })}
    ${ag && !isOwner ? `
    <div style="margin:10px 0 4px;padding:12px 14px;background:var(--surface-2);border:none;border-radius:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:var(--green-800);">
          <i class="ti ti-home-check" style="font-size:16px;"></i> Ägaren finns på ifound
        </div>
        ${ag.hemstatus === "sale" ? `<span style="font-size:11px;font-weight:500;background:var(--green-600);color:#fff;border-radius:999px;padding:3px 10px;">Till salu</span>` : ""}
      </div>
      <div style="font-size:11.5px;color:var(--ink-soft);margin-top:4px;line-height:1.5;">Ägaren ser när någon gillar eller visar intresse för huset.</div>
      ${bo ? "" : `<button id="besokHusBtn" class="btn-primary" style="width:100%;margin-top:10px;"><i class="ti ti-home" aria-hidden="true"></i> Besök husets sida</button>`}
    </div>` : isOwner ? `
    <button id="besokHusBtn" class="btn-ghost" style="width:100%;margin:10px 0 4px;"><i class="ti ti-eye" aria-hidden="true"></i> Se husets sida som andra ser den</button>` : ""}
    ${bostadBlockHtml(pid, name, bo, isOwner)}
    ${(() => {
      const own = state.ownerParcelId === pid;
      const wp = own
        ? (state.wishPrices || {})[pid]
        : (ag?.onskepris ? { amount: Number(ag.onskepris).toLocaleString("sv-SE"), visible: true } : null);
      if (!wp?.amount) return "";
      if (!wp.visible && !own) return "";
      return `
      <div class="wish-banner ${own && !wp.visible ? "wish-banner-private" : ""}">
        <div>
          <div class="wish-banner-label">${own && !wp.visible ? "Ditt önskepris (privat)" : "Ägarens önskepris"}</div>
          <div class="wish-banner-amount">${wp.amount} kr</div>
        </div>
        <i class="ti ${own && !wp.visible ? "ti-lock" : "ti-tag"}" aria-hidden="true"></i>
      </div>
      ${own ? "" : `<div class="wish-banner-note">Fastigheten är inte till salu — men ägaren har angett vad de skulle kunna tänka sig.</div>`}`;
    })()}
    ${teaserHtml}
    ${isOwner ? `
      <div class="agar-rad agar-rad-egen">
        <i class="ti ti-home-check" aria-hidden="true"></i>
        <span><strong>Din fastighet</strong>${state.claimStatus === "verified" ? "Du är godkänd ägare." : "Vi granskar din ansökan."}</span>
        <button onclick="navigate('dashboard')">Min sida</button>
      </div>`
    : ""}
    <div class="panel-meta">${metaRows}</div>
    <div class="panel-actions">
      <button id="likeBtn"     class="panel-btn ${iLiked      ? "active-like"     : ""}"><i class="ti ti-thumb-up"></i> ${iLiked ? "Gillad" : "Gilla"}</button>
      <button id="interestBtn" class="panel-btn ${iInterested ? "active-interest" : ""}"><i class="ti ti-star"></i> ${isMulti ? (iInterested ? "Intresseanmäld" : "Vill bo här") : (iInterested ? "Intresserad" : "Markera intresse")}</button>
    </div>
    <div style="text-align:center;margin:-2px 0 8px;"><button onclick="visaSkillnadGillaIntresse()" style="background:none;border:none;padding:4px;cursor:pointer;font-family:var(--font-body);font-size:12px;color:var(--ink-muted);text-decoration:underline;">Gilla eller intresse – vad är skillnaden?</button></div>
    ${(!isOwner && !isClaimed && !teaserHtml) ? `
      <button class="agar-rad" id="agarRadBtn">
        <i class="ti ti-home-question" aria-hidden="true"></i>
        <span><strong>Är det här ditt hus?</strong>${isBrf ? "Föreningens styrelse kan koppla fastigheten till ett konto." : "Koppla det till ditt konto och se vem som är intresserad."}</span>
        <i class="ti ti-chevron-right agar-rad-pil" aria-hidden="true"></i>
      </button>` : ""}
    <!-- "Följ fastigheten" dold 25 okt: följningar låg bara lokalt och
         ingen notis skickades. Kommer tillbaka med e-postnotiserna. -->
    ${(iLiked || iInterested) && !myPhoto ? `
    <div style="margin-top:8px;">
      <input type="file" id="myPhotoInput" accept="image/*" capture="environment" style="display:none;" />
      <button id="myPhotoBtn" class="panel-btn" style="width:100%;border-style:dashed;">
        <i class="ti ti-camera"></i> Ta en bild att minnas huset med
      </button>
      <div style="text-align:center;margin-top:5px;font-size:11px;color:var(--ink-muted);line-height:1.5;">Sparas bara för dig — så du minns vad du fastnade för.</div>
    </div>` : ""}
    ${postcardHtml}
    ${isMulti ? '' : `
    <div style="margin-top:8px;">
      <button id="subdivisionBtn" class="panel-btn" style="width:100%;${state.subdivisionInterests?.[pid] ? 'background:#F0FDF4;border-color:#16a34a;color:#16a34a;' : ''}">
        <i class="ti ti-cut"></i> ${state.subdivisionInterests?.[pid] ? "Avstyckning — intresse sparat" : "Intresserad av att stycka av tomt"}
      </button>
      <div style="text-align:center;margin-top:6px;">
        <button onclick="navigate('buildNew')" style="background:none;border:none;padding:2px;font-size:11px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);text-decoration:underline;">
          Vad krävs för att bygga? Läs guiden
        </button>
      </div>
    </div>`}
    ${ag && !isOwner ? `
    <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--surface-2);display:flex;gap:9px;align-items:flex-start;">
      <i class="ti ti-shield-lock" style="font-size:16px;color:var(--ink-soft);flex-shrink:0;margin-top:1px;"></i>
      <div style="font-size:11.5px;color:var(--ink-soft);line-height:1.55;">
        <strong style="color:var(--ink);">Betala aldrig handpenning, deposition eller hyra</strong> innan du träffat ägaren och sett kontraktet. ifound förmedlar aldrig betalningar.
      </div>
    </div>
    <div style="text-align:center;margin-top:8px;">
      <button id="anmalAgareBtn" style="background:none;border:none;padding:2px;font-size:11px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);text-decoration:underline;">
        Det här är mitt hus – anmäl
      </button>
    </div>` : ""}
    ${statsHtml}
  `);

  const anmalBtn = document.getElementById("anmalAgareBtn");
  if (anmalBtn) anmalBtn.onclick = () => anmalAgarskap(pid, name);
  const besokHusBtn = document.getElementById("besokHusBtn");
  if (besokHusBtn) besokHusBtn.onclick = () => openHusSida(pid, name, feature);
  const anmalInnehallBtn = document.getElementById("anmalInnehallBtn");
  if (anmalInnehallBtn && bo) anmalInnehallBtn.onclick = () => anmalInnehall(pid, bo.agarskap_id, name);

  // "Claima fastigheten" och "Är det här ditt hus?" går direkt till ansökan
  // (utloggad: konto först, huset kommer ihåg).
  const tillAnsokan = () => {
    if (isOwner) { navigate("dashboard"); return; }
    if (KONTO && state.claimStatus === "verified") {
      toast("Du har redan en godkänd fastighet. Byt fastighet på Min sida först.");
      return;
    }
    openClaimModal({ pid, name });
  };
  const teaserClaim = document.getElementById("teaserClaimBtn");
  if (teaserClaim) teaserClaim.onclick = tillAnsokan;
  const agarRad = document.getElementById("agarRadBtn");
  if (agarRad) agarRad.onclick = tillAnsokan;

  const pcBtn = document.getElementById("postcardBtn");
  if (pcBtn) pcBtn.onclick = () => openPostcardModal(pid, name);

  const myPhotoBtn = document.getElementById("myPhotoBtn");
  const myPhotoInput = document.getElementById("myPhotoInput");
  if (myPhotoBtn && myPhotoInput) {
    myPhotoBtn.onclick = () => myPhotoInput.click();
    myPhotoInput.onchange = () => handleMyPhotoPick(pid, name, myPhotoInput);
  }

  const followBtn = document.getElementById("followBtn");
  if (followBtn) followBtn.onclick = () => {
    const session = loadSession();
    if (!session?.email) {
      openAuthModal('reg');
      toast("Skapa ett konto för att följa och få notiser.");
      return;
    }
    const s = loadState();
    s.myFollows = s.myFollows || {};
    s.parcelNames = s.parcelNames || {}; s.parcelNames[pid] = name;
    if (s.myFollows[pid]) {
      delete s.myFollows[pid];
      saveState(s);
      toast("Du följer inte längre " + name + ".");
    } else {
      s.myFollows[pid] = true;
      saveState(s);
      toast("Du följer nu " + name + " — du får en notis när något händer.");
    }
    renderParcelPanel(feature);
  };

  document.getElementById("likeBtn").onclick = async () => {
    const pa = !(GILLANDE[pid] ? GILLANDE[pid].jag : !!loadState().myLikes?.[pid]);
    const btn = document.getElementById("likeBtn");
    if (btn) btn.disabled = true;
    let antal;
    try {
      antal = await skickaGillande(pid, pa);
    } catch (e) {
      if (btn) btn.disabled = false;
      console.warn("gilla:", e.message);
      toast("Kunde inte spara gillningen just nu. Försök igen.");
      return;
    }
    GILLANDE[pid] = { antal, jag: pa };
    _gillandeHamtat.add(pid);
    // Listan i Sparade objekt är nu inaktuell — hämtas om nästa gång den visas.
    MINA_GILLANDEN = null;
    _minaGillandenGen++;   // en hämtning som redan är på väg är nu inaktuell
    // myLikes är en kopia av serverns lista, inte en egen källa. Den skrivs
    // här så att checklistan och offline-läget hänger med direkt, och skrivs
    // över helt nästa gång mina_gillanden svarar. Antalet sparas inte lokalt.
    const s = loadState();
    s.myLikes = s.myLikes || {};
    s.parcelNames = s.parcelNames || {}; s.parcelNames[pid] = name;
    if (pa) s.myLikes[pid] = true; else delete s.myLikes[pid];
    saveState(s);
    redrawLayer(); renderParcelPanel(feature);
    if (pa) efterGillande(name); else toast("Gillning borttagen.");
  };

  document.getElementById("interestBtn").onclick = async () => {
    if (iInterested) {
      const btn = document.getElementById("interestBtn");
      if (btn) btn.disabled = true;
      try { await skickaIntresse(pid, false); }
      catch (e) { if (btn) btn.disabled = false; toast("Kunde inte ta bort intresset just nu."); return; }
      toast("Intressemarkering borttagen. Meddelanden du skickat finns kvar på Min sida.");
      redrawLayer();
      renderParcelPanel(feature);
    } else {
      // Open modal to add interest + optional message
      openInterestModal(feature, pid, name);
    }
  };

  const subBtn = document.getElementById("subdivisionBtn");
  if (subBtn) subBtn.onclick = () => {
    const s = loadState();
    if (s.subdivisionInterests?.[pid]) {
      toast("Du har redan sparat ett intresse för avstyckning av den här fastigheten.");
      return;
    }
    closePanel();
    toast("Rita det område du är intresserad av på kartan.");
    setTimeout(() => startDrawSubdivision(feature), 200);
  };

  document.getElementById("closePanelBtn").onclick = closePanel;
}

// =========================
// WELCOME VIEW
// =========================

function switchTab(tab) {
  const isLogin = tab === 'login';
  const tLogin = document.getElementById('tabLogin');
  const tReg   = document.getElementById('tabReg');
  const fLogin = document.getElementById('loginForm');
  const fReg   = document.getElementById('regForm');
  if (!tLogin || !tReg || !fLogin || !fReg) return;
  const activeStyle  = 'flex:1;padding:9px;border-radius:8px;border:none;background:#fff;color:var(--ink);font-size:13px;font-weight:500;cursor:pointer;font-family:Inter,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.08);';
  const passiveStyle = 'flex:1;padding:9px;border-radius:8px;border:none;background:transparent;color:var(--ink-soft);font-size:13px;font-weight:500;cursor:pointer;font-family:Inter,sans-serif;';
  tLogin.style.cssText = isLogin  ? activeStyle : passiveStyle;
  tReg.style.cssText   = !isLogin ? activeStyle : passiveStyle;
  fLogin.style.display = isLogin  ? 'flex' : 'none';
  fReg.style.display   = !isLogin ? 'flex' : 'none';
}

function openAuthModal(tab = 'login', regText = null) {
  const existing = document.getElementById('auth-modal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'auth-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';

  overlay.innerHTML = `
    <div class="auth-card" style="background:#fff;border-radius:20px;padding:28px;width:100%;max-width:400px;box-shadow:0 24px 64px rgba(0,0,0,.2);font-family:var(--font-body);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <svg width="16" height="20" viewBox="0 0 64 78" fill="none"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
          <span style="font-size:17px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">i<em style="font-style:normal;color:var(--accent);">found</em></span>
        </div>
        <button onclick="closeAuthModal()" style="width:30px;height:30px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;">✕</button>
      </div>

      <div style="display:flex;background:rgba(17,24,39,.06);border-radius:10px;padding:3px;margin-bottom:20px;">
        <button id="tabLogin" onclick="switchTab('login')" style="flex:1;padding:9px;border-radius:8px;border:none;background:#fff;color:var(--ink);font-size:13px;font-weight:500;cursor:pointer;font-family:Inter,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.08);">Logga in</button>
        <button id="tabReg"   onclick="switchTab('reg')"   style="flex:1;padding:9px;border-radius:8px;border:none;background:transparent;color:var(--ink-soft);font-size:13px;font-weight:500;cursor:pointer;font-family:Inter,sans-serif;">Skapa konto</button>
      </div>

      <div id="loginForm" style="display:flex;flex-direction:column;gap:12px;">
        <div style="background:#F0FDF4;border-radius:10px;padding:10px 14px;font-size:12px;color:#166534;line-height:1.5;">
          <strong>Logga in för att:</strong> spara gillar, skicka intresse, claima din fastighet.
        </div>
        <div><label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:5px;">E-post</label><input id="loginEmail" class="input" type="email" placeholder="din@epost.se" style="width:100%;" /></div>
        <div><label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:5px;">Lösenord</label><input id="loginPass" class="input" type="password" placeholder="••••••••" autocomplete="current-password" style="width:100%;" /></div>
        <div id="loginFel" class="auth-fel" role="alert" hidden></div>
        <button id="loginBtn" class="btn-primary" style="width:100%;justify-content:center;padding:12px;">Logga in</button>
        <button id="glomtBtn" type="button" style="align-self:center;background:none;border:none;padding:2px;cursor:pointer;font-family:var(--font-body);font-size:12px;color:var(--green-600);text-decoration:underline;">Glömt lösenordet?</button>
      </div>

      <div id="regForm" style="display:none;flex-direction:column;gap:12px;">
        <div style="background:var(--accent-soft);border-radius:10px;padding:10px 14px;font-size:12px;color:#7F1D1D;line-height:1.5;">
          ${regText || "Gratis konto — spara dina favoriter och visa intresse för fastigheter."}
        </div>
        <div><label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:5px;" for="regAnvandarnamn">Användarnamn</label>${anvandarnamnFaltHtml("reg")}</div>
        <div><label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:5px;">E-post</label><input id="regEmail" class="input" type="email" placeholder="din@epost.se" style="width:100%;" /></div>
        <div><label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:5px;">Lösenord</label><input id="regPass" class="input" type="password" placeholder="Minst 8 tecken" autocomplete="new-password" style="width:100%;" /></div>
        <div id="regFel" class="auth-fel" role="alert" hidden></div>
        <button id="regBtn" class="btn-primary" style="width:100%;justify-content:center;padding:12px;">Skapa gratis konto</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeAuthModal(); });

  if (tab === 'reg') switchTab('reg');

  // Enter i lösenordsfälten skickar formuläret.
  document.getElementById("loginPass").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("loginBtn").click(); });
  document.getElementById("regPass").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("regBtn").click(); });

  document.getElementById("glomtBtn").onclick = () =>
    openGlomtLosenord(document.getElementById("loginEmail").value.trim().toLowerCase());

  document.getElementById("loginBtn").onclick = async () => {
    const btn   = document.getElementById("loginBtn");
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pass  = document.getElementById("loginPass").value;
    authFel("loginFel", "");
    if (!email || !pass) { authFel("loginFel", "Fyll i både e-post och lösenord."); return; }
    btn.disabled = true; btn.textContent = "Loggar in…";
    const { error } = await sbKlient().auth.signInWithPassword({ email, password: pass });
    if (error) {
      btn.disabled = false; btn.textContent = "Logga in";
      const m = String(error.message || "");
      // Supabase säger samma sak om kontot saknas och om lösenordet är fel —
      // med flit, så att ingen kan pröva vilka e-postadresser som har konto.
      if (/invalid login credentials/i.test(m)) {
        authFel("loginFel", `Vi hittade inget konto med den e-posten och det lösenordet.
          <div class="auth-fel-val">
            <button type="button" onclick="tillRegistrering()">Har du inget konto? Skapa ett gratis</button>
          </div>`);
      } else if (/email not confirmed/i.test(m)) {
        authFel("loginFel", `Du har inte bekräftat din e-post än. Klicka på länken i mejlet från ifound — titta i skräpposten om du inte hittar det.
          <div class="auth-fel-val"><button type="button" onclick="closeAuthModal(); visaBekraftaEpost(${escapeHtmlBasic(JSON.stringify(email))})">Skicka mejlet igen</button></div>`);
      } else {
        authFel("loginFel", escapeHtmlBasic(kontoFel(error)));
      }
      return;
    }
    localStorage.removeItem(LS_SESSION);   // en kvarglömd mäklardemo får inte ligga kvar
    await laddaKonto();
    closeAuthModal();
    toast(KONTO?.namn ? `Välkommen tillbaka, ${KONTO.namn.split(" ")[0]}!` : "Inloggad!");
    // Från startsidan (eller Utforska): till Min sida. Mitt i något annat
    // (ett hus på kartan, guiden) stannar man där man var.
    if (arAdmin()) currentView = "admin";
    else if (currentView === "welcome" || currentView === "feed") currentView = "dashboard";
    render();
    fortsattVantandeClaim();
  };

  document.getElementById("regBtn").onclick = async () => {
    const btn   = document.getElementById("regBtn");
    const name  = rensaAnvandarnamn(document.getElementById("regAnvandarnamn").value);
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const pass  = document.getElementById("regPass").value;
    authFel("regFel", "");
    if (!ANVANDARNAMN_RE.test(name)) { authFel("regFel", "Välj ett användarnamn: 3–20 tecken, bokstäver, siffror och understreck."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { authFel("regFel", "E-postadressen ser inte rätt ut."); return; }
    if (pass.length < 8) { authFel("regFel", "Lösenordet måste vara minst 8 tecken."); return; }
    btn.disabled = true; btn.textContent = "Skapar konto…";
    try {
      const { data: ledig } = await sbKlient().rpc("anvandarnamn_ledigt", { n: name });
      if (ledig === "upptaget") { btn.disabled = false; btn.textContent = "Skapa gratis konto"; authFel("regFel", `Användarnamnet @${escapeHtmlBasic(name)} är redan taget. Välj ett annat.`); return; }
    } catch {}
    const { data, error } = await sbKlient().auth.signUp({
      email, password: pass, options: { data: { namn: name, anvandarnamn: name, ...(hamtaVantandeClaim() ? { vill_claima: hamtaVantandeClaim() } : {}) }, emailRedirectTo: APP_URL },
    });
    const finnsRedan = `Det finns redan ett konto på den e-posten.
          <div class="auth-fel-val"><button type="button" onclick="tillInloggning()">Logga in i stället</button></div>`;
    if (error) {
      btn.disabled = false; btn.textContent = "Skapa gratis konto";
      const m = String(error.message || "");
      authFel("regFel", /already registered|already been registered|already exists/i.test(m) ? finnsRedan : escapeHtmlBasic(kontoFel(error)));
      return;
    }
    // Med e-postbekräftelse påslagen svarar Supabase "ok" även när kontot
    // redan finns, men utan identiteter.
    if (!data?.session && Array.isArray(data?.user?.identities) && data.user.identities.length === 0) {
      btn.disabled = false; btn.textContent = "Skapa gratis konto";
      authFel("regFel", finnsRedan);
      return;
    }
    if (!data?.session) {
      // Servern kräver bekräftelse via e-post (när det slås på igen).
      closeAuthModal();
      visaBekraftaEpost(email);
      return;
    }
    localStorage.removeItem(LS_SESSION);
    await laddaKonto();
    closeAuthModal();
    toast("Konto skapat — välkommen!");

    // Skickade de ett meddelande innan kontot fanns? Slutför det nu.
    const st = loadState();
    const pend = st.pendingInterest;
    if (pend) {
      delete st.pendingInterest; saveState(st);
      saveInterest(pend.pid, pend.name, pend.message);
    }

    // Landa på Min sida så välkomstflödet (rollvalet) visas direkt.
    currentView = "dashboard"; render();
    fortsattVantandeClaim();
  };
}

function closeAuthModal() {
  const overlay = document.getElementById('auth-modal-overlay');
  if (overlay) overlay.remove();
}

// Liten ruta i samma stil som inloggningen. closeAuthModal stänger den.
function enkelAuthRuta(innehall) {
  closeAuthModal();
  const overlay = document.createElement('div');
  overlay.id = 'auth-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px;overflow-y:auto;';
  overlay.innerHTML = `
    <div class="auth-card" style="background:#fff;border-radius:20px;padding:28px;width:100%;max-width:400px;margin:auto 0;box-shadow:0 24px 64px rgba(0,0,0,.2);font-family:var(--font-body);">
      <div style="display:flex;justify-content:flex-end;margin:-8px -8px 4px 0;">
        <button onclick="closeAuthModal()" aria-label="Stäng" style="width:30px;height:30px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);">✕</button>
      </div>
      <div id="authRutaInnehall">${innehall}</div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeAuthModal(); });
  return overlay;
}

const AUTH_ETIKETT = 'display:block;font-size:12px;font-weight:500;color:var(--ink-soft);margin-bottom:5px;';

// Glömt lösenordet: servern mejlar en länk som leder tillbaka hit.
function openGlomtLosenord(epost = "") {
  enkelAuthRuta(`
    <h2 style="font-family:var(--font-display);font-size:22px;margin:0 0 8px;color:var(--ink);">Glömt lösenordet</h2>
    <p style="font-size:14px;line-height:1.5;color:var(--ink-soft);margin:0 0 16px;">Skriv e-posten du loggar in med. Vi skickar en länk där du väljer ett nytt lösenord.</p>
    <label for="glomtEmail" style="${AUTH_ETIKETT}">E-post</label>
    <input id="glomtEmail" class="input" type="email" autocomplete="email" placeholder="din@epost.se" style="width:100%;margin-bottom:14px;" />
    <button id="glomtSkicka" class="btn-primary" style="width:100%;justify-content:center;padding:12px;">Skicka länk</button>
    <button id="glomtTillbaka" type="button" style="display:block;margin:12px auto 0;background:none;border:none;cursor:pointer;font-family:var(--font-body);font-size:12px;color:var(--green-600);text-decoration:underline;">Tillbaka till inloggningen</button>
  `);
  const inp = document.getElementById("glomtEmail");
  inp.value = epost || "";
  inp.focus();
  inp.addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("glomtSkicka").click(); });
  document.getElementById("glomtTillbaka").onclick = () => openAuthModal('login');
  document.getElementById("glomtSkicka").onclick = async () => {
    const btn = document.getElementById("glomtSkicka");
    const email = inp.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast("E-postadressen ser inte rätt ut."); return; }
    btn.disabled = true; btn.textContent = "Skickar…";
    const { error } = await sbKlient().auth.resetPasswordForEmail(email, { redirectTo: APP_URL });
    if (error) {
      btn.disabled = false; btn.textContent = "Skicka länk";
      toast(kontoFel(error));
      return;
    }
    // Samma svar oavsett om kontot finns — annars går det att lista vilka som har konto.
    document.getElementById("authRutaInnehall").innerHTML = `
      <h2 style="font-family:var(--font-display);font-size:22px;margin:0 0 8px;color:var(--ink);">Kolla din e-post</h2>
      <p style="font-size:14px;line-height:1.5;color:var(--ink-soft);margin:0 0 16px;">Om det finns ett konto på <strong>${escapeHtmlBasic(email)}</strong> har vi skickat en länk. Den gäller i en timme. Hittar du den inte, titta i skräpposten.</p>
      <button onclick="closeAuthModal()" class="btn-primary" style="width:100%;justify-content:center;padding:12px;">Stäng</button>`;
  };
}

// Länken från mejlet loggar in tillfälligt. Här väljs det nya lösenordet.
let _nyttLosenordOppet = false;
function openNyttLosenord() {
  if (_nyttLosenordOppet && document.getElementById("nyttPass1")) return;
  _nyttLosenordOppet = true;
  enkelAuthRuta(`
    <h2 style="font-family:var(--font-display);font-size:22px;margin:0 0 8px;color:var(--ink);">Välj nytt lösenord</h2>
    <p style="font-size:14px;line-height:1.5;color:var(--ink-soft);margin:0 0 16px;">${KONTO?.email ? `För <strong>${escapeHtmlBasic(KONTO.email)}</strong>. ` : ""}Minst 8 tecken.</p>
    <label for="nyttPass1" style="${AUTH_ETIKETT}">Nytt lösenord</label>
    <input id="nyttPass1" class="input" type="password" autocomplete="new-password" style="width:100%;margin-bottom:12px;" />
    <label for="nyttPass2" style="${AUTH_ETIKETT}">Samma lösenord igen</label>
    <input id="nyttPass2" class="input" type="password" autocomplete="new-password" style="width:100%;margin-bottom:14px;" />
    <button id="nyttSpara" class="btn-primary" style="width:100%;justify-content:center;padding:12px;">Spara lösenordet</button>
  `);
  document.getElementById("nyttPass1").focus();
  document.getElementById("nyttPass2").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("nyttSpara").click(); });
  document.getElementById("nyttSpara").onclick = async () => {
    const btn = document.getElementById("nyttSpara");
    const p1 = document.getElementById("nyttPass1").value;
    const p2 = document.getElementById("nyttPass2").value;
    if (p1.length < 8) { toast("Lösenordet måste vara minst 8 tecken."); return; }
    if (p1 !== p2) { toast("Lösenorden är inte likadana."); return; }
    btn.disabled = true; btn.textContent = "Sparar…";
    const { error } = await sbKlient().auth.updateUser({ password: p1 });
    if (error) {
      btn.disabled = false; btn.textContent = "Spara lösenordet";
      toast(/session|jwt|not authenticated|missing/i.test(error.message || "")
        ? "Länken har gått ut. Begär en ny under Logga in → Glömt lösenordet."
        : kontoFel(error));
      return;
    }
    _nyttLosenordOppet = false;
    closeAuthModal();
    toast("Lösenordet är bytt. Du är inloggad.");
    await laddaKonto();
    currentView = arAdmin() ? "admin" : "dashboard"; render();
  };
}



// =========================
// AREA SEARCH OVERLAY
// =========================
async function showAreaSearch(query) {
  // Show loading overlay
  const overlay = document.createElement('div');
  overlay.id = 'area-search-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;background:var(--page-bg);font-family:"Inter",sans-serif;';

  overlay.innerHTML = `
    <div style="height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:#fff;border-bottom:1px solid #EBEBEB;flex-shrink:0;">
      <button onclick="closeAreaSearch()" style="display:flex;align-items:center;gap:7px;background:transparent;border:none;font-size:13px;color:#666;cursor:pointer;font-family:var(--font-body);">
        <i class="ti ti-arrow-left" aria-hidden="true"></i> Tillbaka
      </button>
      <div style="font-size:14px;font-weight:500;color:var(--green-900);" id="areaTitle">Söker efter "${query}"...</div>
      <div style="width:80px;"></div>
    </div>
    <div style="flex:1;display:grid;grid-template-columns:1fr 340px;overflow:hidden;">
      <!-- Map side -->
      <div style="position:relative;">
        <div id="areaMap" style="width:100%;height:100%;"></div>
        <div id="areaMapStatus" style="position:absolute;bottom:12px;left:12px;background:rgba(255,255,255,.9);border-radius:8px;padding:7px 12px;font-size:12px;color:#666;backdrop-filter:blur(8px);">
          Laddar karta...
        </div>
      </div>
      <!-- Results side -->
      <div style="border-left:1px solid #EBEBEB;overflow-y:auto;background:#fff;">
        <div style="padding:16px 16px 8px;">
          <div style="font-size:11px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:#999;margin-bottom:12px;">Fastigheter i området</div>
          <div id="areaResults" style="display:flex;flex-direction:column;gap:10px;">
            <div style="text-align:center;padding:40px 16px;color:#BBB;font-size:13px;">Söker...</div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Init map
  await new Promise(r => setTimeout(r, 100));

  const areaMap = L.map('areaMap', {
    zoomControl: true,
    attributionControl: false,
  }).setView([56.046, 12.694], 13);

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19
  }).addTo(areaMap);

  // Search with Nominatim
  try {
    // Landsomfattande sökning. Tidigare klistrades ' Helsingborg' på varje fråga,
    // vilket gjorde det omöjligt att söka någon annanstans i Sverige.
    // countrycodes=se begränsar till Sverige; SEARCH_BIAS ger hemorten företräde
    // utan att utesluta resten av landet.
    const biased = SEARCH_BIAS ? `${query}, ${SEARCH_BIAS}` : query;
    let res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(biased)}&format=json&limit=3&polygon_geojson=1&countrycodes=se&accept-language=sv`);
    let results = await res.json();

    // Ingen träff nära hemorten? Sök då i hela landet.
    if (!results.length && SEARCH_BIAS) {
      res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=3&polygon_geojson=1&countrycodes=se&accept-language=sv`);
      results = await res.json();
    }
    if (!results.length) {
      document.getElementById('areaTitle').textContent = 'Inga resultat för "' + query + '"';
      document.getElementById('areaResults').innerHTML = '<div style="text-align:center;padding:40px 16px;color:#BBB;font-size:13px;">Hittade inget område. Prova en annan sökning.</div>';
      return;
    }

    const place = results[0];
    const name = place.display_name.split(',')[0];
    document.getElementById('areaTitle').textContent = name;
    document.getElementById('areaMapStatus').textContent = name;

    // Fit map to bbox
    const bbox = place.boundingbox; // [minlat, maxlat, minlon, maxlon]
    const bounds = [[parseFloat(bbox[0]), parseFloat(bbox[2])], [parseFloat(bbox[1]), parseFloat(bbox[3])]];
    areaMap.fitBounds(bounds, { padding: [30, 30] });

    // Draw area polygon if available
    if (place.geojson) {
      L.geoJSON(place.geojson, {
        style: {
          color: '#B8233A',
          weight: 2.5,
          fillColor: '#B8233A',
          fillOpacity: 0.08,
          dashArray: '6,4',
        }
      }).addTo(areaMap);
    } else {
      // Fallback: draw bbox rectangle
      L.rectangle(bounds, {
        color: '#B8233A',
        weight: 2,
        fillColor: '#B8233A',
        fillOpacity: 0.06,
        dashArray: '6,4',
      }).addTo(areaMap);
    }

    // Load parcels in area — det som hämtats hittills i sessionen
    const cached = lastGeoJson;
    if (cached?.features?.length) {
      try {
        const geojson = cached;
        const minLat = parseFloat(bbox[0]), maxLat = parseFloat(bbox[1]);
        const minLon = parseFloat(bbox[2]), maxLon = parseFloat(bbox[3]);

        // Filter parcels in bbox
        const inArea = (geojson.features || []).filter(f => {
          const g = f.geometry;
          if (!g) return false;
          const coords = g.type === 'Polygon' ? g.coordinates[0] : g.type === 'MultiPolygon' ? g.coordinates[0][0] : null;
          if (!coords?.length) return false;
          const lons = coords.map(p => p[0]);
          const lats = coords.map(p => p[1]);
          const cx = lons.reduce((a,b)=>a+b)/lons.length;
          const cy = lats.reduce((a,b)=>a+b)/lats.length;
          return cx >= minLon && cx <= maxLon && cy >= minLat && cy <= maxLat;
        });

        // Draw parcels
        if (inArea.length) {
          const parcelLayer = L.geoJSON({ type:'FeatureCollection', features: inArea }, {
            style: { color:'rgba(255,255,255,0.7)', weight:1, fill:true, fillColor:'#fff', fillOpacity:0.01 },
            smoothFactor: 0,
            onEachFeature: (feature, layer) => {
              layer.on('click', () => {
                closeAreaSearch();
                currentView = 'map';
                render();
              });
              layer.on('mouseover', () => layer.setStyle({ color:'#B8233A', weight:2, fillOpacity:0.08 }));
              layer.on('mouseout', () => layer.setStyle({ color:'rgba(255,255,255,0.7)', weight:1, fillOpacity:0.01 }));
            }
          }).addTo(areaMap);

          // Fix pointer events
          setTimeout(() => {
            const pane = areaMap.getPanes().overlayPane;
            if (pane) pane.querySelectorAll('path').forEach(p => p.style.pointerEvents = 'all');
          }, 300);

          document.getElementById('areaMapStatus').textContent = inArea.length.toLocaleString('sv-SE') + ' fastigheter i ' + name;
        }

        // Show mini feed of demo properties in area
        const DEMO = [
          { name:"Laröd 3:19",       meta:"Gård · 5 200 kvm",  likes:41, img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&q=60" },
          { name:"Pålsjö 4:7",       meta:"Villa · 240 kvm",   likes:18, img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=200&q=60" },
          { name:"Fredriksdal 6:1",  meta:"Villa · 5,75 mkr",  likes:19, img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&q=60" },
          { name:"Söder 8:22",       meta:"Lägenhet · Söder",  likes:14, img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=200&q=60" },
        ];

        const resultsEl = document.getElementById('areaResults');
        if (resultsEl) {
          resultsEl.innerHTML = `
            <div style="font-size:12px;color:#999;margin-bottom:8px;">${inArea.length} tomter hittade</div>
            ${DEMO.map(p => `
              <div onclick="closeAreaSearch();currentView='feed';render();" style="display:flex;gap:10px;align-items:center;cursor:pointer;padding:10px;border-radius:10px;border:0.5px solid #EBEBEB;background:#FAFAF8;">
                <img src="${p.img}" style="width:52px;height:52px;border-radius:8px;object-fit:cover;flex-shrink:0;" />
                <div style="flex:1;min-width:0;">
                  <div style="font-size:13px;font-weight:500;color:var(--green-900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</div>
                  <div style="font-size:11px;color:#999;margin-top:2px;">${p.meta}</div>
                  <div style="font-size:11px;color:#999;margin-top:4px;">♡ ${p.likes}</div>
                </div>
                <i class="ti ti-chevron-right" style="font-size:14px;color:#DDD;" aria-hidden="true"></i>
              </div>
            `).join('')}
            <button onclick="closeAreaSearch();currentView='feed';render();" style="width:100%;padding:10px;border-radius:10px;border:1.5px solid #B8233A;background:transparent;color:var(--accent);font-size:13px;font-weight:500;font-family:var(--font-body);cursor:pointer;margin-top:4px;">
              Se alla fastigheter i ${name}
            </button>
          `;
        }

      } catch(e) {
        console.warn('Area filter error:', e);
      }
    } else {
      // No cached parcels — show demo results only
      const resultsEl = document.getElementById('areaResults');
      if (resultsEl) {
        resultsEl.innerHTML = `
          <div style="font-size:12px;color:#999;margin-bottom:12px;">Öppna kartan för att se alla tomter</div>
          <button onclick="closeAreaSearch();currentView='map';render();" style="width:100%;padding:10px;border-radius:10px;border:1.5px solid #B8233A;background:transparent;color:var(--accent);font-size:13px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
            Visa ${name} på kartan
          </button>
        `;
      }
    }

  } catch(e) {
    console.error('Area search error:', e);
    document.getElementById('areaTitle').textContent = 'Sökning misslyckades';
    document.getElementById('areaResults').innerHTML = '<div style="text-align:center;padding:40px 16px;color:#BBB;font-size:13px;">Kunde inte hämta data. Försök igen.</div>';
  }
}

function closeAreaSearch() {
  const overlay = document.getElementById('area-search-overlay');
  if (overlay) overlay.remove();
}

function landingLike(btn) {
  const session = loadSession();
  if (!session?.email) {
    openAuthModal('reg');
    toast("Skapa ett konto för att spara gillar!");
    return;
  }
  const isLiked = btn.style.color === 'rgb(194, 98, 42)';
  btn.style.color = isLiked ? '#9CA3AF' : '#B8233A';
  btn.textContent = isLiked ? '♡' : '♥';
  toast(isLiked ? 'Gillning borttagen' : 'Gillad!');
}

// Visar toningen bara när det finns mer att scrolla till, och döljer den när
// användaren nått slutet. Annars lovar den innehåll som inte finns.
function initHeroChipsOverflow() {
  const wrap = document.getElementById("heroChipsWrap");
  const strip = document.getElementById("heroChips");
  if (!wrap || !strip) return;
  const update = () => {
    const more = strip.scrollWidth - strip.clientWidth - strip.scrollLeft > 8;
    wrap.classList.toggle("has-overflow", more);
  };
  strip.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  requestAnimationFrame(update);
}

function focusLandingSearch() {
  const wrap = document.getElementById("landingSearchWrap");
  const input = document.getElementById("landingSearch");
  if (!wrap || !input) return;
  wrap.scrollIntoView({ behavior: "smooth", block: "center" });
  wrap.classList.add("search-pulse");
  setTimeout(() => wrap.classList.remove("search-pulse"), 1400);
  setTimeout(() => input.focus(), 350);
}

function landingSelectType(btn) {
  const wrap = document.getElementById("landingTypePills");
  if (wrap) wrap.querySelectorAll(".type-pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");

  // Tidigare satte den här funktionen bara en variabel som ingen läste — knapparna
  // var alltså rent dekorativa. Nu skrivs valet till samma nyckel som feeden
  // redan filtrerar på, så det följer med när användaren går vidare.
  const type = btn.dataset.type;
  window._landingType = type;
  if (type && type !== "Alla typer") localStorage.setItem("ifound_type_filter", type);
  else localStorage.removeItem("ifound_type_filter");

  const label = document.getElementById("typeFilterHint");
  if (label) {
    label.textContent = (type && type !== "Alla typer")
      ? `Visar ${type.toLowerCase()} när du söker eller utforskar`
      : "";
  }
}

function clearFeedTypeFilter() {
  localStorage.removeItem("ifound_type_filter");
  render();
}

function feedChip(btn) {
  document.querySelectorAll(".area-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  const area = btn.textContent.trim();
  document.querySelectorAll("#masonryGrid .pin-card").forEach(card => {
    const name = card.querySelector(".pin-name")?.textContent || "";
    card.style.display = (area === "Alla" || name.includes(area)) ? "" : "none";
  });
}

function renderWelcome() {
  const PINS = [
    { name:"Laröd 3:19",       meta:"Gård · 5 200 kvm",  badge:"pb-hot",  badgeTxt:"58 gillar", likes:58, interested:12, h:220, img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=70" },
    { name:"Raus Plantage 7:2",meta:"Gård · 4 800 kvm",  badge:"pb-new",  badgeTxt:"Ny claim",  likes:6,  interested:2,  h:175, img:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=70" },
    { name:"Fredriksdal 6:1",  meta:"Villa · 5,75 mkr",  badge:"pb-sale", badgeTxt:"Till salu", likes:19, interested:6,  h:190, img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=70" },
    { name:"Pålsjö 4:7",       meta:"Villa · 240 kvm",   badge:"",        badgeTxt:"",          likes:41, interested:9,  h:245, img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=70" },
    { name:"Kulla 1:4",        meta:"Tomt · 2 400 kvm",  badge:"pb-hot",  badgeTxt:"Populär",   likes:24, interested:7,  h:175, img:"https://images.unsplash.com/photo-1449844908441-8829872d2607?w=400&q=70" },
    { name:"Söder 8:22",       meta:"Lägenhet · Söder",  badge:"",        badgeTxt:"",          likes:14, interested:3,  h:195, img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=70" },
    { name:"Viken Strand 4:2", meta:"Kusthus · 145 kvm", badge:"pb-hot",  badgeTxt:"Populär",   likes:58, interested:12, h:225, img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=70" },
    { name:"Rådhuset 3:1",     meta:"Villa · Centrum",   badge:"pb-new",  badgeTxt:"Ny claim",  likes:18, interested:4,  h:180, img:"https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=70" },
  ];

  const TOPS = [
    { n:1, name:"Laröd 3:19",       meta:"58 gillar · Gård",  img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&q=60" },
    { n:2, name:"Pålsjö 4:7",       meta:"41 gillar · Villa",  img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=300&q=60" },
    { n:3, name:"Kulla 1:4",        meta:"24 gillar · Tomt",   img:"https://images.unsplash.com/photo-1449844908441-8829872d2607?w=300&q=60" },
    { n:4, name:"Fredriksdal 6:1",  meta:"19 gillar · Villa",  img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&q=60" },
  ];

  const session = loadSession();
  const isLoggedIn = !!session?.email;
  const user = isLoggedIn ? getCurrentUser() : null;

  app.innerHTML = `
    <div style="background:var(--page-bg);min-height:100vh;font-family:var(--font-body);">

      <nav class="dashboard-nav">
        <div class="nav-left">
          <div class="logo" style="cursor:default;">
            <svg width="17" height="21" viewBox="0 0 64 78" fill="none" aria-hidden="true"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
            <span class="logo-ord"><span class="logo-text">i<em>found</em></span>${HOME_SIGNATUR}</span>
          </div>
          ${isLoggedIn ? `<div class="nav-greeting">Hej, ${user?.name || ""}!</div>` : ''}
        </div>
        <div class="nav-center">
          ${isLoggedIn ? `<button class="nav-tab" onclick="navigate('dashboard')">Min sida</button>` : ''}
          ${UTFORSKA_PA ? `<button class="nav-tab" onclick="currentView='feed';render();">Utforska</button>` : ""}
          <button class="nav-tab" onclick="currentView='map';render();">Karta</button>
          <button class="nav-tab" onclick="navigate('buildNew')">Bygga nytt hus</button>
          ${MAKLARDEMO_PA ? `<button class="nav-tab" onclick="navigate('brokerWelcome')">För mäklare</button>` : ""}
        </div>
        <div class="nav-right">
          ${isLoggedIn
            ? `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" id="logoutBtnWelcome">Logga ut</button>`
            : `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('login')">Logga in</button>
               <button class="btn-primary" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('reg')">Kom igång</button>`
          }
        </div>
      </nav>

      <!-- Hero. Mobil: en kolumn. Desktop (>=900px): asymmetriskt rutnät
           där högerspalten bär riktigt innehåll, inte dekor. -->
      <div class="hero-green">
        <div class="shell hero-grid">
          <div class="hero-main">
            <h1 class="hero-title">Alla hus.<br>Inte bara de<br>till salu.</h1>
            <p class="hero-lead">Varje fastighet finns här, inte bara de som annonseras. Visa intresse för huset du fastnat för — eller se vad folk tycker om ditt eget.</p>
            <div class="hero-search" id="landingSearchWrap">
              <i class="ti ti-search" aria-hidden="true"></i>
              <input id="landingSearch" placeholder="Sök adress eller fastighet..." autocomplete="off" role="combobox" aria-expanded="false" aria-controls="landingForslag" />
              <button id="landingSearchBtn">Sök</button>
              <div class="hero-forslag" id="landingForslag" role="listbox" hidden></div>
            </div>
            <div class="hero-chips-wrap" id="heroChipsWrap">
              <div class="hero-chips" id="heroChips">
                <button id="landingNearMe" class="chip chip-solid">
                  <i class="ti ti-current-location" aria-hidden="true"></i> Nära mig
                </button>
                ${(()=>{
                  const recent = JSON.parse(localStorage.getItem('ifound_recent_searches') || '[]');
                  if (!recent.length) return '';
                  return recent.slice(0,3).map(q =>
                    '<button class="chip" title="' + escapeHtmlBasic(q) + '" data-q="' + escapeHtmlBasic(q) + '" onclick="sokFranStart(this.dataset.q)">' + escapeHtmlBasic(q) + '</button>'
                  ).join('');
                })()}
              </div>
            </div>

            <div class="type-pills-wrap">
            <div id="landingTypePills" class="type-pills type-pills-hero">
              ${(() => {
                const active = localStorage.getItem("ifound_type_filter") || "Alla typer";
                return ["Alla typer","Villa","Lägenhet","Tomt/Gård","Fritidshus","Uthyrning"].map(t =>
                  `<button class="type-pill ${t === active ? "active" : ""}" data-type="${t}" onclick="landingSelectType(this)">${t}</button>`
                ).join("");
              })()}
            </div>
            </div>
          </div>

          <aside class="hero-aside" aria-label="Fastigheter med mest intresse">
            <div class="aside-head">Mest intresse just nu</div>
            ${[...PROP_DATA].sort((a,b)=>b.likes-a.likes).slice(0,4).map(pr => `
              <button class="aside-row" onclick="navigateProp(${pr.id})">
                <span class="aside-name">
                  <span class="beteckning">${pr.name}</span>
                  <span class="aside-meta">${pr.meta.split(" · ").slice(-1)[0]}</span>
                </span>
                <span class="aside-stat">${pr.likes} <i class="ti ti-heart-filled" aria-hidden="true"></i></span>
              </button>
            `).join("")}
            <button class="aside-more" onclick="currentView='feed';render();">Se alla <i class="ti ti-arrow-right" aria-hidden="true"></i></button>
          </aside>
        </div>
      </div>

      <!-- Två valv. Dörren är produktens egen metafor — så rita den som en dörr. -->
      <div class="shell arches">
        <div class="arch" onclick="currentView='map';render();">
          <div class="arch-top"><i class="ti ti-map-search" aria-hidden="true"></i></div>
          <div class="arch-body">
            <div class="arch-label">Jag har sett ett hus</div>
            <div class="arch-title">Åkte du förbi ett hus du aldrig kan glömma?</div>
            <div class="arch-text">Visa ditt intresse — även om det inte är till salu.</div>
            <div class="arch-cta">Utforska på kartan <i class="ti ti-arrow-right" aria-hidden="true"></i></div>
          </div>
        </div>
        <div class="arch" onclick="focusLandingSearch()">
          <div class="arch-top arch-top-owner"><i class="ti ti-home-heart" aria-hidden="true"></i></div>
          <div class="arch-body">
            <div class="arch-label">Jag äger ett hus</div>
            <div class="arch-title">Vad tycker folk om ditt hus?</div>
            <div class="arch-text">Se vem som gillat eller visat intresse för din fastighet.</div>
            <div class="arch-cta">Sök upp min fastighet <i class="ti ti-arrow-right" aria-hidden="true"></i></div>
          </div>
        </div>
      </div>

      <!-- Så funkar det: samma flöde berättat från båda hållen. Här nämns vykortet
           första gången — som utfall av ett flöde, inte som en lös knapp. -->
      <div class="how-section">
        <div class="how-inner">
          <div class="how-heading">Så funkar ifound</div>
          <div class="how-cols">

            <div class="how-col">
              <div class="how-col-head">
                <span class="how-badge how-badge-visitor"><i class="ti ti-map-search" aria-hidden="true"></i></span>
                För dig som hittat ett hus
              </div>
              <ol class="how-steps">
                <li><span class="how-num">1</span><div><strong>Hitta huset på kartan</strong><span>Klicka på vilken tomt som helst — alla fastigheter finns med, inte bara de till salu.</span></div></li>
                <li><span class="how-num">2</span><div><strong>Visa ditt intresse</strong><span>Gilla eller visa intresse anonymt — eller skriv några rader till ägaren från ditt användarnamn.</span></div></li>
                <li><span class="how-num">3</span><div><strong>Ägaren ser ditt intresse</strong><span>Finns ägaren på ifound ser hen ditt intresse direkt. Annars ligger det kvar tills ägaren går med.</span></div></li>
              </ol>
            </div>

            <div class="how-col">
              <div class="how-col-head">
                <span class="how-badge how-badge-owner"><i class="ti ti-home-heart" aria-hidden="true"></i></span>
                För dig som äger ett hus
              </div>
              <ol class="how-steps">
                <li><span class="how-num">1</span><div><strong>Sök upp din fastighet</strong><span>Den finns redan på kartan. Du behöver inte lägga upp något.</span></div></li>
                <li><span class="how-num">2</span><div><strong>Se vilka som gillat och visat intresse</strong><span>Kanske står någon redan och väntar på att du ska fundera på att sälja.</span></div></li>
                <li><span class="how-num">3</span><div><strong>Du bestämmer om du vill visas</strong><span>Allt är privat tills du väljer annat. Ingen mäklare, ingen värdering, inget krångel.</span></div></li>
              </ol>
            </div>

          </div>
        </div>
      </div>

      <!-- Scenarier. MEDVETET märkta som exempel, inte som kundomdömen —
           uppdiktade recensioner är vilseledande marknadsföring. Syftet är
           att förklara vad man faktiskt gör med tjänsten. -->
      <div class="stories">
        <div class="shell">
          <div class="stories-head">
            <h2 class="stories-title">Så här kan det gå till</h2>
            <p class="stories-sub">Två situationer som ifound är byggt för. Exemplen är påhittade och beskriver hur tjänsten är tänkt att fungera.</p>
          </div>

          <div class="stories-scatter">
            <article class="story story-buyer">
              <div class="story-img">
                <img src="story-tomt.jpg" alt="Nybyggt hus under uppförande på en avstyckad tomt" loading="lazy" width="1200" height="675" />
              </div>
              <div class="story-tag">Exempel · Köparen</div>
              <h3 class="story-headline">Tomten fanns. Den var bara inte till salu.</h3>
              <div class="story-body">
                <p>Ett par letade villatomt i ett år utan att hitta något. På en promenad gick de förbi en stor trädgård där halva ytan stod oanvänd — men fastigheten låg förstås inte ute.</p>
                <p>Via ifound ritade de ut den del av tomten de var intresserade av och skickade en fråga om avstyckning. Ägaren, ett pensionerat par som tyckte trädgården blivit för stor att sköta, hade funderat på saken i flera år utan att veta hur man börjar.</p>
                <p>De hade aldrig hittat varandra på bostadssajterna, eftersom det inte fanns någon annons att hitta.</p>
              </div>
              <div class="story-foot">
                <span class="beteckning">Skulle du göra samma sak?</span>
                <button class="story-link" onclick="openByggbar()">Hitta mark på kartan <i class="ti ti-arrow-right" aria-hidden="true"></i></button>
              </div>
            </article>

            <article class="story story-owner">
              <div class="story-img">
                <img src="story-villa.jpg" alt="Villa med blommande trädgård" loading="lazy" width="1200" height="675" />
              </div>
              <div class="story-tag">Exempel · Ägaren</div>
              <h3 class="story-headline">Sålde utan att någonsin lägga ut huset.</h3>
              <div class="story-body">
                <p>En familj funderade på att flytta, men drog sig för hela processen: styling, fotografering, visningar varje söndag, och risken att ligga ute i flera månader med ett pris som sakta måste sänkas.</p>
                <p>I stället claimade de sin fastighet på ifound och angav vad de skulle kunna tänka sig att sälja för. Huset syntes aldrig som annonserat — bara som möjligt.</p>
                <p>Efter några veckor hörde någon av sig som redan gillat huset tidigare. Affären gjordes upp innan den blev en försäljningsprocess.</p>
              </div>
              <div class="story-foot">
                <span class="beteckning">Äger du en fastighet?</span>
                <button class="story-link" onclick="focusLandingSearch()">Sök upp din fastighet <i class="ti ti-arrow-right" aria-hidden="true"></i></button>
              </div>
            </article>
          </div>
        </div>
      </div>

      <!-- Topplistor -->
      <div style="max-width:900px;margin:0 auto;padding:0 20px 36px;">
        <div style="text-align:center;margin-bottom:22px;">
          <div style="font-size:15px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">Husen folk fastnar för just nu</div>
          <div style="font-size:13px;color:var(--ink-muted);margin-top:3px;">Riktiga fastigheter — och intresset de fått den senaste tiden.</div>
        </div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px;">
          <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">Mest gillade</div>
          <button onclick="currentView='feed';render();" style="font-size:12px;font-weight:500;color:var(--accent);background:transparent;border:none;cursor:pointer;font-family:var(--font-body);display:flex;align-items:center;gap:3px;">Alla <i class="ti ti-chevron-right" style="font-size:12px;" aria-hidden="true"></i></button>
        </div>
        <div class="tops-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:28px;">
          ${TOPS.map(c=>`
            <div onclick="currentView='feed';render();" style="border-radius:12px;overflow:hidden;position:relative;cursor:pointer;height:130px;">
              <img src="${c.img}" style="width:100%;height:100%;object-fit:cover;" alt="${c.name}" loading="lazy" />
              <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.65) 0%,transparent 55%);"></div>
              <div style="position:absolute;top:8px;left:8px;width:22px;height:22px;border-radius:50%;background:rgba(17,24,39,.55);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:500;color:#fff;">${c.n}</div>
              <div style="position:absolute;bottom:0;left:0;right:0;padding:10px;">
                <div style="font-size:12px;font-weight:500;color:#fff;">${c.name}</div>
                <div style="font-size:11px;color:rgba(255,255,255,.7);margin-top:1px;">${c.meta}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Masonry grid -->
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px;">
          <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">Utforska fastigheter</div>
          <button onclick="currentView='feed';render();" style="font-size:12px;font-weight:500;color:var(--accent);background:transparent;border:none;cursor:pointer;font-family:var(--font-body);display:flex;align-items:center;gap:3px;">Se alla <i class="ti ti-chevron-right" style="font-size:12px;" aria-hidden="true"></i></button>
        </div>
        <div class="landing-masonry" style="columns:4;column-gap:10px;margin-bottom:36px;">
          ${PINS.map(p=>`
            <div onclick="currentView='feed';render();" style="break-inside:avoid;margin-bottom:10px;border-radius:12px;overflow:hidden;cursor:pointer;background:#fff;border:0.5px solid rgba(17,24,39,.07);position:relative;">
              <div style="position:relative;">
                <img src="${p.img}" style="width:100%;height:${p.h}px;object-fit:cover;display:block;" alt="${p.name}" loading="lazy" />
                ${p.badge ? `<div style="position:absolute;top:8px;left:8px;font-size:10px;font-weight:500;padding:3px 8px;border-radius:999px;background:rgba(227,19,44,.88);color:#fff;">${p.badgeTxt}</div>` : ''}
                <button onclick="event.stopPropagation();landingLike(this)" style="position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.92);border:none;cursor:pointer;font-size:14px;color:var(--ink-muted);">♡</button>
              </div>
              <div style="padding:9px 11px 11px;">
                <div style="font-size:12px;font-weight:500;color:var(--ink);">${p.name}</div>
                <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${p.meta}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:7px;font-size:11px;color:var(--ink-muted);">
                  <span>♡ ${p.likes}</span>
                  ${p.interested ? `<span style="font-size:10px;font-weight:500;color:var(--accent);background:var(--accent-soft);padding:2px 7px;border-radius:999px;">${p.interested} intresserade</span>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Hur det fungerar -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:36px;">
          ${[
            {num:"01", title:"Hitta huset", desc:"Sök adress, scrolla flödet eller öppna kartan och zooma in till det hus du fastnade för."},
            {num:"02", title:"Visa ditt intresse", desc:"Gilla huset utan konto, eller skapa ett gratis konto och skriv till ägaren — även om fastigheten inte är till salu. Skriver du syns ditt användarnamn, inget annat."},
            {num:"03", title:"Ägaren bestämmer", desc:"Fastighetsägaren ser ditt intresse och väljer om de vill svara, visa upp sin bostad eller sätta ett pris."},
          ].map(s=>`
            <div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:14px;padding:20px;">
              <div style="font-size:11px;font-weight:500;color:var(--accent);letter-spacing:.08em;margin-bottom:10px;">${s.num}</div>
              <div style="font-size:14px;font-weight:500;color:var(--ink);margin-bottom:6px;">${s.title}</div>
              <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;">${s.desc}</div>
            </div>
          `).join('')}
        </div>

        <!-- CTA -->
        <div class="welcome-cta">
          <div>
            <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:#fff;margin-bottom:4px;">Är det ditt hus? Gå med.</div>
            <div style="font-size:13px;color:rgba(255,255,255,.5);">Se vem som är intresserad av din fastighet — gratis.</div>
          </div>
          <div class="welcome-cta-btns">
            <button onclick="${!loadSession()?.email ? "openAuthModal('reg')" : loadState().ownerParcelId ? "navigate('dashboard')" : "openClaimModal()"}" style="padding:11px 20px;border-radius:10px;border:none;background:#fff;color:var(--ink);font-size:13px;font-weight:500;cursor:pointer;font-family:var(--font-body);white-space:nowrap;">${loadSession()?.email && loadState().ownerParcelId ? "Se din fastighet" : "Claima din fastighet"}</button>
            ${MAKLARDEMO_PA ? `<button onclick="navigate('brokerWelcome')" style="padding:11px 20px;border-radius:10px;border:0.5px solid rgba(255,255,255,.25);background:transparent;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:var(--font-body);white-space:nowrap;">För mäklare</button>` : ""}
          </div>
        </div>
      </div>
    </div>
  `;

  if (isLoggedIn) {
    const logoutBtn = document.getElementById("logoutBtnWelcome");
    if (logoutBtn) logoutBtn.onclick = () => { clearSession(); toast("Utloggad."); navigate("welcome"); };
  }

  // Search handler
  document.getElementById("landingSearchBtn").onclick = () => {
    const q = document.getElementById("landingSearch").value.trim();
    // Persist chosen property type so feed can apply it as a filter
    const type = window._landingType && window._landingType !== "Alla typer" ? window._landingType : null;
    if (type) localStorage.setItem("ifound_type_filter", type); else localStorage.removeItem("ifound_type_filter");
    if (!q) { currentView = "map"; render(); return; }
    sokFranStart(q);
  };

  kopplaSokforslag(document.getElementById("landingSearch"), document.getElementById("landingForslag"),
                   () => document.getElementById("landingSearchBtn").click());

  initHeroChipsOverflow();

  // Near me
  document.getElementById("landingNearMe").onclick = () => {
    const btn = document.getElementById("landingNearMe");
    if (!navigator.geolocation) { toast("Din webbläsare stödjer inte platsfunktion."); return; }
    btn.textContent = "Söker...";
    navigator.geolocation.getCurrentPosition(
      pos => {
        currentView = "map";
        render();
        setTimeout(() => {
          const mapBtn = document.getElementById("nearMeMapBtn");
          if (mapBtn) mapBtn.click();
        }, 600);
      },
      () => {
        toast("Kunde inte hämta din position.");
        btn.innerHTML = '<i class="ti ti-current-location" style="font-size:13px;"></i> Nära mig';
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };
}

// =========================
// PROP DATA (fastigheter)
// =========================
const PROP_DATA = [
  { id:0, name:"Laröd 3:19",        meta:"Gård · 5 200 kvm · Laröd",         type:"Passiv",    likes:41, interested:9,  img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80&auto=format", imgs:["https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80&auto=format"], desc:"En magnifik gård i lantligt läge med generösa ytor och äldre karaktärsbyggnad." },
  { id:1, name:"Raus Plantage 7:2",  meta:"Gård · 4 800 kvm · Raus",          type:"Ny claim",  likes:6,  interested:2,  img:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80&auto=format", imgs:[], desc:"Nyligen claimad fastighet — ägaren håller sin profil privat för tillfället." },
  { id:2, name:"Kulla 1:4",          meta:"Tomt · 2 400 kvm · Höganäs",       type:"Passiv",    likes:24, interested:7,  img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80&auto=format", imgs:[], desc:"Stor obebyggd tomt med fantastiskt läge. Perfekt för den som drömmer om att bygga sitt drömhus." },
  { id:3, name:"Pålsjö 4:7",         meta:"Villa · 240 kvm · Pålsjö",         type:"Passiv",    likes:18, interested:4,  img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80&auto=format", imgs:["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80&auto=format"], desc:"Välskött villa i ett av Helsingborgs mest eftertraktade lägen." },
  { id:4, name:"Fredriksdal 6:1",    meta:"Villa · 195 kvm · Helsingborg",    type:"Till salu", likes:19, interested:6,  img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80&auto=format", imgs:["https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80&auto=format"], desc:"Rymlig villa med charmig trädgård nära Fredriksdals museer.", price:"5 750 000 kr" },
  { id:5, name:"Söder 8:22",         meta:"Lägenhet · 72 kvm · Helsingborg",  type:"Uthyrning", likes:14, interested:0,  img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80&auto=format", imgs:[], desc:"Modern lägenhet på Söder med balkong och öppen planlösning.", price:"9 800 kr/mån" },
  { id:6, name:"Viken Strand 4:2",   meta:"Kusthus · 145 kvm · Viken",        type:"Passiv",    likes:58, interested:12, img:"https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80&auto=format", imgs:[], desc:"Drömläge direkt mot havet i Viken." },
  { id:7, name:"Pålsjö 12:8",        meta:"Villa · 220 kvm · Pålsjö",         type:"Till salu", likes:31, interested:11, img:"https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80&auto=format", imgs:[], desc:"Exklusiv villa i Pålsjö med parkliknande tomt.", price:"4 200 000 kr" },
];

function navigateProp(id) {
  currentView = "property_" + id;
  render();
}

// =========================
// BYGGA NYTT HUS — informationsvy
// Målgrupp: den som vill stycka av och bygga friliggande. Kopplar ihop
// avstyckningsflödet på kartan med hela projektkedjan.
// Siffror är riktvärden (kontrollerade aug 2026) och varierar kraftigt per
// kommun och nätägare — därför alltid spann, aldrig exakta belopp.
// =========================
function renderBuildNew() {
  const session = loadSession();
  const isLoggedIn = !!session?.email;
  const user = isLoggedIn ? getCurrentUser() : null;

  const STEPS = [
    {
      n: 1, icon: "ti-map-search", title: "Hitta marken", time: "Här börjar allt", highlight: true,
      text: "Den svåraste delen är inte bygglovet — det är att hitta marken. Färdiga tomter är sällsynta och säljs ofta innan de annonseras. Med ifound kan du hitta en tomt eller en stor trädgård som aldrig legat ute, och fråga ägaren om möjligheten att stycka av.",
    },
    {
      n: 2, icon: "ti-file-search", title: "Förhandsbesked", time: "10 v – 6 mån",
      text: "Ligger marken utanför detaljplan söker du förhandsbesked hos kommunens byggnadsnämnd. Det är ett bindande besked om att marken får bebyggas, och det gäller i två år. Gör alltid detta <strong>före</strong> avstyckningen — annars riskerar du att betala för en tomt du inte får bygga på.",
    },
    {
      n: 3, icon: "ti-cut", title: "Avstyckning", time: "6–18 mån",
      text: "Lantmäteriet bildar den nya fastigheten genom en lantmäteriförrättning. Här löses också servitut för väg, vatten och avlopp över stamfastigheten. Räkna med lång kötid — det här är oftast projektets tidsmässiga flaskhals.",
    },
    {
      n: 4, icon: "ti-license", title: "Bygglov", time: "10 v – 6 mån",
      text: "Kommunen prövar husets placering, storlek och utformning. Efter beviljat lov krävs tekniskt samråd och startbesked innan du får börja bygga. Du behöver en certifierad kontrollansvarig redan i ansökan.",
    },
    {
      n: 5, icon: "ti-plug-connected", title: "Anslutningar", time: "3–12 mån",
      text: "El, vatten, avlopp och fiber. Den här posten underskattas nästan alltid — se detaljerna nedan. Begär offerter tidigt, eftersom leveranstiderna på elnätssidan kan vara långa och avgörande för byggstarten.",
    },
    {
      n: 6, icon: "ti-home-check", title: "Bygga och flytta in", time: "8–18 mån",
      text: "Grundläggning, stomme, tätt hus, installationer och inredning. Kommunen håller ett slutsamråd och utfärdar slutbesked — först då får du formellt flytta in.",
    },
  ];

  const UTILITIES = [
    {
      icon: "ti-bolt", tone: "el", title: "El",
      lead: "Elnätsanslutningen följer en schablon från Energimarknadsinspektionen, baserad på avståndet fågelvägen till närmaste anslutningspunkt.",
      rows: [
        ["Inom 200 m från anslutningspunkt", "Fast grundavgift, ofta 50 000–60 000 kr"],
        ["Längre än 200 m", "Grundavgift + meteravgift per zon — kan nå 150 000–290 000 kr"],
        ["Över 1 800 m", "Individuell offert, ingen schablon"],
      ],
      tips: [
        "Kolla avståndet till närmaste anslutningspunkt <strong>innan</strong> du binder dig vid marken. Det är den enskilt största prisvariabeln.",
        "Ansluter grannar samtidigt ska kostnaden för sträckan över 200 m delas mellan er — det kan halvera notan.",
        "Beställningen görs av en elinstallatör registrerad hos Elsäkerhetsverket, som skickar föranmälan åt dig.",
        "Begär byggström tidigt. Den behövs långt innan huset står färdigt.",
      ],
    },
    {
      icon: "ti-droplet", tone: "va", title: "Vatten och avlopp",
      lead: "Här går den stora skiljelinjen: ligger tomten inom kommunalt verksamhetsområde eller inte? Svaret ändrar kostnad, tidsplan och vilka tillstånd du behöver.",
      rows: [
        ["Inom verksamhetsområde", "Anläggningsavgift, ofta 100 000–230 000 kr"],
        ["Utanför — enskilt avlopp", "60 000–300 000 kr beroende på lösning"],
        ["Egen borrad brunn", "Tillkommer, prissätts per meter borrdjup"],
        ["Tillstånd för enskilt avlopp", "Ansökningsavgift ofta 3 000–10 000 kr"],
      ],
      tips: [
        "Ligger tomten inom verksamhetsområdet är anslutning normalt <strong>obligatorisk</strong> — du kan inte välja en enskild lösning för att spara pengar.",
        "Enskilt avlopp kräver alltid tillstånd från kommunens miljökontor innan arbetet påbörjas. Bygglov räcker inte.",
        "Markens genomsläpplighet avgör vilken avloppslösning som godkänns. En undersökning tidigt sparar dyra omtag.",
        "Har du egen brunn behöver avståndet till avloppsanläggningar hållas — även grannarnas.",
      ],
    },
    {
      icon: "ti-shovel", tone: "mark", title: "Mark och dagvatten",
      lead: "Det som ligger under marken avgör grundläggningskostnaden — och det syns inte på en visning.",
      rows: [
        ["Geoteknisk undersökning", "Krävs oftast inför bygglov"],
        ["Radonmätning", "Avgör om radonsäker grund behövs"],
        ["Dagvattenhantering", "Kan krävas lokalt omhändertagande på tomten"],
      ],
      tips: [
        "Lera, fyllnadsmassor eller högt grundvatten kan lägga hundratusentals kronor på grunden.",
        "Berg nära ytan låter stabilt, men gör schakt för ledningar dyrt.",
        "Fråga efter tidigare markanvändning — gammal deponi eller verkstad kan innebära saneringskrav.",
      ],
    },
  ];

  const PITFALLS = [
    ["Köpa mark utan förhandsbesked", "Den vanligaste och dyraste missen. Utan besked vet du inte om marken får bebyggas — och förrättningskostnaden tas ut även om svaret blir nej."],
    ["Glömma servituten", "Nya tomten behöver säkrad rätt till väg, vatten och avlopp över stamfastigheten. Löses det inte i förrättningen blir det en grannkonflikt senare."],
    ["Underskatta anslutningarna", "El, VA och fiber kan tillsammans landa på 200 000–400 000 kr. De ingår sällan i priset från husleverantören."],
    ["Missa strandskyddet", "Inom 100 meter från strandlinjen — ibland utvidgat till 300 meter — krävs dispens. Gäller även småbäckar och insjöar."],
    ["Räkna med en snabb process", "Från idé till inflyttning tar det i praktiken ofta 2–4 år. Lantmäteriets kötid går sällan att påskynda."],
  ];

  app.innerHTML = `
    <div style="background:var(--page-bg);min-height:100vh;font-family:var(--font-body);">

      <nav class="dashboard-nav">
        <div class="nav-left">
          <button class="tillbaka-knapp" onclick="tillbaka()" aria-label="Tillbaka"><i class="ti ti-arrow-left" aria-hidden="true"></i></button>
          <div class="logo" onclick="navigate('welcome')" style="cursor:pointer;">
            <svg width="17" height="21" viewBox="0 0 64 78" fill="none" aria-hidden="true"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
            <span class="logo-ord"><span class="logo-text">i<em>found</em></span>${HOME_SIGNATUR}</span>
          </div>
          ${isLoggedIn ? `<div class="nav-greeting">Hej, ${user?.name || ""}!</div>` : ''}
        </div>
        <div class="nav-center">
          ${isLoggedIn ? `<button class="nav-tab" onclick="navigate('dashboard')">Min sida</button>` : ''}
          ${UTFORSKA_PA ? `<button class="nav-tab" onclick="currentView='feed';render();">Utforska</button>` : ""}
          <button class="nav-tab" onclick="currentView='map';render();">Karta</button>
          <button class="nav-tab active">Bygga nytt hus</button>
        </div>
        <div class="nav-right">
          ${isLoggedIn
            ? `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" id="logoutBtnBuild">Logga ut</button>`
            : `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('login')">Logga in</button>
               <button class="btn-primary" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('reg')">Kom igång</button>`
          }
        </div>
      </nav>

      <div class="bn-hero">
        <div class="bn-hero-inner">
          <div class="bn-eyebrow">Guide</div>
          <h1 class="bn-title">Bygga nytt hus<br>på egen tomt</h1>
          <p class="bn-lead">Hela kedjan från mark till slutbesked — förhandsbesked, avstyckning, bygglov och de anslutningar som nästan alltid kostar mer än man tror. Och varför det allra första steget, att hitta marken, är det som stoppar flest.</p>
        </div>
      </div>

      <div class="bn-wrap">

        <div class="bn-role">
          <div class="bn-role-icon"><i class="ti ti-map-pin-plus" aria-hidden="true"></i></div>
          <div>
            <div class="bn-role-title">Problemet är sällan bygglovet. Det är marken.</div>
            <div class="bn-role-text">
              De flesta som vill bygga fastnar direkt: det finns inga tomter till salu. Men marken finns — den är bara en del av någon annans trädgård, en åkerkant eller en obebyggd lucka mellan två hus. Ägaren har kanske aldrig ens funderat på att stycka av.
              <br><br>
              På ifound hittar du den marken på kartan, ritar ut exakt vilken del du är intresserad av och skickar en fråga till ägaren — även om ingenting är till salu. Det är där husprojektet börjar.
            </div>
            <div class="bn-role-actions">
              <button class="bn-btn-primary" onclick="openByggbar()">
                <i class="ti ti-map-2" aria-hidden="true"></i> Hitta mark på kartan
              </button>
              <button class="bn-btn-ghost" onclick="currentView='feed';render();">Se vad andra intresserat sig för</button>
            </div>
          </div>
        </div>

        <h2 class="bn-h2">Processen, steg för steg</h2>
        <div class="bn-steps">
          ${STEPS.map(s => `
            <div class="bn-step ${s.highlight ? 'bn-step-hl' : ''}">
              <div class="bn-step-num"><i class="ti ${s.icon}" aria-hidden="true"></i></div>
              <div class="bn-step-body">
                <div class="bn-step-head">
                  <span class="bn-step-title">${s.n}. ${s.title}</span>
                  <span class="bn-step-time">${s.time}</span>
                </div>
                <div class="bn-step-text">${s.text}</div>
              </div>
            </div>
          `).join("")}
        </div>

        <h2 class="bn-h2">El, vatten och avlopp</h2>
        <p class="bn-sub">Posten som oftast spränger budgeten. Kostnaden styrs av var tomten ligger i förhållande till befintliga ledningar — inte av hur huset ser ut.</p>

        ${UTILITIES.map(u => `
          <div class="bn-card">
            <div class="bn-card-head">
              <span class="bn-card-icon bn-icon-${u.tone}"><i class="ti ${u.icon}" aria-hidden="true"></i></span>
              <span class="bn-card-title">${u.title}</span>
            </div>
            <div class="bn-card-lead">${u.lead}</div>
            <div class="bn-rows">
              ${u.rows.map(r => `<div class="bn-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}
            </div>
            <div class="bn-tips-label">Att tänka på</div>
            <ul class="bn-tips">
              ${u.tips.map(t => `<li><i class="ti ti-point-filled" aria-hidden="true"></i><span>${t}</span></li>`).join("")}
            </ul>
          </div>
        `).join("")}

        <h2 class="bn-h2">Fem dyra misstag</h2>
        <div class="bn-pitfalls">
          ${PITFALLS.map(p => `
            <div class="bn-pitfall">
              <i class="ti ti-alert-triangle" aria-hidden="true"></i>
              <div>
                <strong>${p[0]}</strong>
                <span>${p[1]}</span>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="bn-disclaimer">
          <i class="ti ti-info-circle" aria-hidden="true"></i>
          <div>Beloppen är riktvärden för 2026 och varierar kraftigt mellan kommuner och nätägare. Avgifter och handläggningstider måste alltid kontrolleras mot din kommun, ditt elnätsbolag och Lantmäteriet innan du räknar på ett projekt. Guiden ersätter inte rådgivning.</div>
        </div>

        <div class="bn-cta">
          <div class="bn-cta-title">Börja med marken</div>
          <div class="bn-cta-text">Hitta tomten eller trädgården du vill bygga på — och fråga ägaren, även om den inte är till salu.</div>
          <button class="bn-btn-primary" onclick="currentView='map';render();">
            <i class="ti ti-map-2" aria-hidden="true"></i> Öppna kartan
          </button>
        </div>

      </div>
      <div style="height:90px;"></div>
    </div>
  `;

  const lo = document.getElementById("logoutBtnBuild");
  if (lo) lo.onclick = () => { clearSession(); navigate("welcome"); };
}

// =========================
// SPARADE OBJEKT — dina gillade och intresserade fastigheter
// Läser användarens FAKTISKA likes/intressen, med den egna bilden om den finns.
// =========================
function renderSaved() {
  const session = loadSession();
  const isLoggedIn = !!session?.email;
  const user = isLoggedIn ? getCurrentUser() : null;
  const state = loadState();

  // Gillandena kommer från servern (mina_gillanden). Tills svaret finns
  // visas den lokala listan, och vyn ritas om en gång när servern svarat.
  const { liked: likedSet, all } = sparadeObjektIds(state);
  if (!MINA_GILLANDEN) {
    hamtaMinaGillanden().then(() => {
      if (!MINA_GILLANDEN) return;   // misslyckad hämtning: ingen omritning, ingen loop
      if (currentView === "saved") renderSaved();
    });
  }
  const names = state.parcelNames || {};
  const photos = state.myPhotos || {};
  const pmeta = state.parcelMeta || {};
  const addrs = state.parcelAddresses || {};
  const types = {};
  all.forEach(pid => { types[pid] = getKnownType(pid); });

  const card = (pid) => {
    const nm = names[pid] || pid;
    const photo = photos[pid];
    const liked = likedSet.has(pid);
    const interested = !!state.myInterests?.[pid];
    const wp = (state.wishPrices || {})[pid];
    const m = pmeta[pid] || {};
    const addr = addrs[pid];
    // Areal och adress är olika sorters uppgift och sätts i mono respektive
    // brödtext. Radas de upp likadant blir kortet gröt.
    const areaTxt = m.area ? `${Number(m.area).toLocaleString("sv-SE")} kvm` : null;
    return `
      <button class="saved-card" onclick="openParcelById('${String(pid).replace(/'/g,"\\'")}','${String(nm).replace(/'/g,"\\'")}','saved')">
        <div class="saved-thumb ${photo ? '' : 'saved-thumb-empty'}">
          ${photo ? `<img src="${photo}" alt="" />` : `<i class="ti ti-map-pin"></i>`}
          ${photo ? `<span class="saved-thumb-tag">Din bild</span>` : ''}
        </div>
        <div class="saved-info">
          <div class="beteckning">${nm}</div>
          <div class="saved-meta-row">
            ${types[pid] ? `<span class="saved-type">${types[pid]}</span>` : ''}
            ${areaTxt ? `<span class="saved-area">${areaTxt}</span>` : ''}
          </div>
          <div class="saved-addr" data-addr="${pid}">${addr || ''}</div>
          <div class="saved-tags">
            ${liked ? `<span class="saved-pill saved-pill-like"><i class="ti ti-thumb-up"></i> Gillad</span>` : ''}
            ${interested ? `<span class="saved-pill saved-pill-int"><i class="ti ti-star"></i> Intresserad</span>` : ''}
            ${wp?.visible && wp.amount ? `<span class="saved-pill saved-pill-price">${wp.amount} kr</span>` : ''}
          </div>
        </div>
        <i class="ti ti-chevron-right saved-arrow"></i>
      </button>`;
  };

  app.innerHTML = `
    <div style="background:var(--page-bg);min-height:100vh;font-family:var(--font-body);">
      <nav class="dashboard-nav">
        <div class="nav-left">
          <div class="logo" onclick="navigate('welcome')" style="cursor:pointer;">
            <svg width="17" height="21" viewBox="0 0 64 78" fill="none" aria-hidden="true"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
            <span class="logo-ord"><span class="logo-text">i<em>found</em></span>${HOME_SIGNATUR}</span>
          </div>
        </div>
        <div class="nav-center">
          <button class="nav-tab" onclick="navigate('dashboard')">Min sida</button>
          ${UTFORSKA_PA ? `<button class="nav-tab" onclick="currentView='feed';render();">Utforska</button>` : ""}
          <button class="nav-tab" onclick="currentView='map';render();">Karta</button>
        </div>
        <div class="nav-right">
          <button class="btn-ghost" style="font-size:12px;padding:7px 13px;" onclick="navigate('dashboard')">Tillbaka</button>
        </div>
      </nav>

      <div class="saved-wrap">
        <div class="saved-head">
          <button class="saved-back" onclick="navigate('dashboard')"><i class="ti ti-arrow-left"></i> Min sida</button>
          <h1 class="saved-title">Sparade objekt</h1>
          <p class="saved-sub">${all.length ? `${all.length} ${all.length === 1 ? 'fastighet' : 'fastigheter'} du fastnat för.` : 'Här samlas husen du gillar och visar intresse för.'}</p>
        </div>

        ${all.length ? `<div class="saved-list">${all.map(card).join('')}</div>` : `
          <div class="saved-empty">
            <i class="ti ti-heart"></i>
            <div class="saved-empty-title">Inga sparade objekt ännu</div>
            <div class="saved-empty-sub">Åk ut, hitta ett hus du fastnar för, och gilla det på kartan. Det dyker upp här.</div>
            <button class="bn-btn-primary" onclick="currentView='map';render();"><i class="ti ti-map-2"></i> Öppna kartan</button>
          </div>`}
      </div>
      <div style="height:80px;"></div>
    </div>
  `;

  // Adresser fylls i efterhand, en per sekund. Korten renderas direkt utan
  // dem — att vänta in fjorton nätverksanrop innan sidan visas vore värre
  // än att adressen dyker upp en stund senare.
  all.forEach(pid => {
    const m = pmeta[pid];
    if (!m?.lat || addrs[pid] !== undefined) return;
    queueAddressLookup(pid, m.lat, m.lon, (id, addr) => {
      if (!addr || currentView !== "saved") return;
      const el = document.querySelector(`.saved-addr[data-addr="${CSS.escape(id)}"]`);
      if (el) el.textContent = addr;
    });
  });
}

// Öppna kartan och zooma till en fastighet från en lista
async function openParcelById(pid, name, origin) {
  // Varifrån man kom, så att panelen kan erbjuda en väg tillbaka. Utan det
  // är enda vägen ur kartan bottenmenyn eller att gissa sig fram.
  window._focusOrigin = origin || currentView || null;

  // Kartan behöver veta var fastigheten ligger för att flytta dit innan den
  // hämtas (focusPendingParcelFromMeta). Egna gillanden och intressen har
  // koordinater från servern, men andras hus — t.ex. i ett bevakat områdes
  // topplista — har det inte. Då frågar vi sök() på beteckningen.
  const meta = loadState().parcelMeta?.[pid];
  if (!(meta?.lat && meta?.lon) && name) {
    try {
      const traff = (await sokIfound(name)).find(h => String(h.fastighet_id) === String(pid));
      if (traff?.lat != null && traff?.lon != null) {
        const s = loadState();
        s.parcelMeta = s.parcelMeta || {};
        s.parcelMeta[pid] = { area: s.parcelMeta[pid]?.area ?? null, lat: traff.lat, lon: traff.lon };
        saveState(s);
      }
    } catch (e) { console.warn("[ifound] Kunde inte slå upp fastighetens läge:", e.message); }
  }

  currentView = "map";
  window._pendingParcelFocus = { pid, name };
  render();
}

// Etiketter för vyerna man kan komma FRÅN till en fastighet.
const FOCUS_ORIGIN_LABELS = {
  saved:     "Sparade objekt",
  dashboard: "Min sida",
  feed:      "Utforska",
};

function goBackFromFocus() {
  const origin = window._focusOrigin;
  window._focusOrigin = null;
  clearFocusHighlight();
  closePanel();
  currentView = origin && FOCUS_ORIGIN_LABELS[origin] ? origin : "dashboard";
  render();
}

// =========================
// FEED VIEW (Pinterest)
// =========================
function renderFeed() {
  const pins = [
    { id:0, name:"Laröd 3:19",       meta:"Gård · 5 200 kvm",  badge:"pb-hot",  badgeText:"41 gillar", likes:41, interested:9,  img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=75&auto=format", imgH:260 },
    { id:1, name:"Raus Plantage 7:2", meta:"Gård · 4 800 kvm",  badge:"pb-new",  badgeText:"Ny claim",  likes:6,  interested:2,  img:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=75&auto=format", imgH:180 },
    { id:2, name:"Kulla 1:4",         meta:"Tomt · 2 400 kvm",  badge:"pb-hot",  badgeText:"Populär",   likes:24, interested:7,  img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=75&auto=format", imgH:160 },
    { id:3, name:"Pålsjö 4:7",        meta:"Villa · 240 kvm",   badge:"pb-quiet",badgeText:"Passiv",    likes:18, interested:4,  img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=75&auto=format", imgH:220 },
    { id:4, name:"Fredriksdal 6:1",   meta:"Villa · 5,75 mkr",  badge:"pb-sale", badgeText:"Till salu", likes:19, interested:6,  img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=75&auto=format", imgH:180 },
    { id:5, name:"Söder 8:22",        meta:"Lägenhet · 9 800/mån", badge:"pb-rent",badgeText:"Uthyrning",likes:14,interested:0,  img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=75&auto=format", imgH:200 },
    { id:6, name:"Viken Strand 4:2",  meta:"Kusthus · 145 kvm", badge:"pb-hot",  badgeText:"58 gillar", likes:58, interested:12, img:"https://images.unsplash.com/photo-1449844908441-8829872d2607?w=400&q=75&auto=format", imgH:240 },
    { id:7, name:"Pålsjö 12:8",       meta:"Villa · 220 kvm",   badge:"pb-sale", badgeText:"Till salu", likes:31, interested:11, img:"https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=75&auto=format", imgH:170 },
  ];

  const session = loadSession();
  const state = loadState();
  const myLikes = state.myLikes || {};
  const isLoggedIn = !!session?.email;

  const typeFilter = localStorage.getItem("ifound_type_filter");
  const typeMatchers = {
    "Villa": p => p.meta.includes("Villa"),
    "Lägenhet": p => p.meta.includes("Lägenhet"),
    "Tomt/Gård": p => p.meta.includes("Tomt") || p.meta.includes("Gård"),
    "Fritidshus": p => p.meta.includes("Kusthus"),
    "Uthyrning": p => p.badge === "pb-rent" || p.meta.includes("/mån"),
  };
  const filteredPins = (typeFilter && typeMatchers[typeFilter]) ? pins.filter(typeMatchers[typeFilter]) : pins;

  app.innerHTML = `
    <div class="feed-page">
      <nav class="dashboard-nav">
        <div class="nav-left">
          <div class="logo" onclick="navigate('welcome')" style="cursor:pointer;">
            <svg width="18" height="23" viewBox="0 0 64 78" fill="none"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
            <span class="logo-ord"><span class="logo-text">i<em>found</em></span>${HOME_SIGNATUR}</span>
          </div>
        </div>
        <div class="nav-center">
          ${isLoggedIn ? `<button class="nav-tab" onclick="navigate('dashboard')">Min sida</button>` : ''}
          ${UTFORSKA_PA ? `<button class="nav-tab active">Utforska</button>` : ""}
          <button class="nav-tab" onclick="currentView='map';render();">Karta</button>
          <button class="nav-tab" onclick="navigate('buildNew')">Bygga nytt hus</button>
        </div>
        <div class="nav-right">
          ${isLoggedIn
            ? `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" id="logoutBtn">Logga ut</button>`
            : `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('login')">Logga in</button>
               <button class="btn-primary" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('reg')">Kom igång</button>`
          }
        </div>
      </nav>

      <!-- Onboarding bar -->
      ${!state.onboardingDone ? `
        <div id="onboardingBar" style="background:var(--ink);border-bottom:0.5px solid rgba(255,255,255,.08);padding:10px 16px;display:flex;align-items:center;gap:0;overflow-x:auto;scrollbar-width:none;">
          ${[
            {icon:"ti-map-2",      label:"Karta",    desc:"Hitta fastigheter nära dig"},
            {icon:"ti-heart",      label:"Gilla",    desc:"Spara det du fastnar för"},
            {icon:"ti-star",       label:"Intresse", desc:"Skicka intresse till ägaren"},
            {icon:"ti-home-check", label:"Claima",   desc:"Är det ditt hus? Gå med!"},
          ].map((s,i) => `
            <div style="display:flex;align-items:center;gap:8px;padding:0 14px;border-right:${i<3?'0.5px solid rgba(255,255,255,.08)':'none'};flex-shrink:0;">
              <div style="width:28px;height:28px;border-radius:7px;background:rgba(227,19,44,.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="ti ${s.icon}" style="font-size:14px;color:var(--accent);"></i>
              </div>
              <div>
                <div style="font-size:11px;font-weight:500;color:#fff;">${s.label}</div>
                <div style="font-size:10px;color:rgba(255,255,255,.4);">${s.desc}</div>
              </div>
            </div>
          `).join('')}
          <button onclick="dismissOnboarding()" style="margin-left:auto;flex-shrink:0;background:transparent;border:none;color:rgba(255,255,255,.3);font-size:18px;cursor:pointer;padding:0 8px;line-height:1;">✕</button>
        </div>
      ` : ''}

      <!-- Search bar -->
      <div style="padding:10px 12px;background:#fff;border-bottom:0.5px solid rgba(17,24,39,.08);display:flex;gap:8px;">
        <div style="flex:1;display:flex;align-items:center;gap:8px;background:var(--page-bg);border-radius:999px;padding:8px 14px;border:0.5px solid rgba(17,24,39,.10);position:relative;">
          <i class="ti ti-search" style="font-size:16px;color:var(--ink-muted);flex-shrink:0;"></i>
          <input id="feedSearch" placeholder="Sök område eller gata..." style="flex:1;border:none;background:transparent;font-size:13px;font-family:var(--font-body);color:var(--ink);outline:none;" />
          <div id="searchDropdown" style="display:none;position:absolute;top:calc(100% + 8px);left:0;right:0;background:#fff;border:0.5px solid rgba(17,24,39,.10);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.10);z-index:100;overflow:hidden;"></div>
        </div>
        <button id="nearMeBtn" style="display:flex;align-items:center;gap:6px;background:var(--ink);color:#fff;border:none;border-radius:999px;padding:8px 16px;font-size:12px;font-weight:500;font-family:var(--font-body);cursor:pointer;white-space:nowrap;">
          <i class="ti ti-current-location" style="font-size:15px;"></i> Nära mig
        </button>
      </div>

      <!-- Area chips -->
      <div class="area-bar">
        <button class="area-chip active" onclick="feedChip(this)">Alla</button>
        <button class="area-chip" onclick="feedChip(this)">Pålsjö</button>
        <button class="area-chip" onclick="feedChip(this)">Raus</button>
        <button class="area-chip" onclick="feedChip(this)">Laröd</button>
        <button class="area-chip" onclick="feedChip(this)">Söder</button>
        <button class="area-chip" onclick="feedChip(this)">Höganäs</button>
      </div>

      ${typeFilter ? `
        <div style="padding:8px 12px 0;">
          <span style="display:inline-flex;align-items:center;gap:6px;background:var(--ink);color:#fff;font-size:12px;font-weight:500;padding:6px 8px 6px 12px;border-radius:999px;">
            Typ: ${typeFilter}
            <button onclick="clearFeedTypeFilter()" style="background:rgba(255,255,255,.15);border:none;color:#fff;width:18px;height:18px;border-radius:50%;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>
          </span>
        </div>
      ` : ''}

      <!-- Claim nudge -->
      ${(() => {
        // Ingen påhittad siffra här: den egna fastigheten om den finns,
        // annars en uppmaning att ansöka.
        const egen = isLoggedIn && state.ownerParcelId;
        const bet = egen ? escapeHtmlBasic(state.parcelNames?.[state.ownerParcelId] || "Din fastighet") : "";
        const klick = egen ? "navigate('dashboard')" : isLoggedIn ? "openClaimModal()" : "openAuthModal('reg')";
        return `
      <div class="claim-nudge" onclick="${klick}">
        <div class="claim-nudge-icon"><i class="ti ti-home-check" style="font-size:20px;color:var(--accent);"></i></div>
        <div style="flex:1;">
          <div class="claim-nudge-title">${egen ? 'Din fastighet' : 'Är det ditt hus?'}</div>
          <div class="claim-nudge-sub">${egen ? `<span class="beteckning">${bet}</span> — se gillanden och intresse på Min sida` : isLoggedIn ? 'Välj din fastighet på kartan och se intresset för den' : 'Claima din fastighet och se intresset för den'}</div>
        </div>
        <i class="ti ti-chevron-right" style="color:var(--ink-muted);"></i>
      </div>`;
      })()}

      <!-- Masonry grid -->
      <div class="masonry-grid" id="masonryGrid">
        ${filteredPins.length ? filteredPins.map(p => {
          const liked = !!myLikes[p.id];
          return '<div class="pin-card" onclick="navigateProp(' + p.id + ')">'
            + '<div class="pin-img-wrap">'
            + '<img src="' + p.img + '" alt="' + p.name + '" style="width:100%;height:' + p.imgH + 'px;object-fit:cover;display:block;" loading="lazy" />'
            + '<div class="pin-top">'
            + (p.badge ? '<div class="pin-badge ' + p.badge + '">' + p.badgeText + '</div>' : '<div></div>')
            + '<button class="pin-like-btn ' + (liked ? 'liked' : '') + '" onclick="event.stopPropagation();feedToggleLike(this,' + p.id + ')" aria-label="Gilla"><i class="ti ti-heart"></i></button>'
            + '</div></div>'
            + '<div class="pin-body"><div class="pin-name">' + p.name + '</div><div class="pin-meta">' + p.meta + '</div>'
            + '<div class="pin-footer"><div class="pin-likes"><i class="ti ti-heart" style="font-size:12px;"></i><strong>' + p.likes + '</strong></div>'
            + (p.interested ? '<div class="pin-interest-badge">' + p.interested + ' intresserade</div>' : '')
            + '</div></div></div>';
        }).join('') : '<div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:var(--ink-muted);font-size:13px;">Inga fastigheter av den här typen just nu.</div>'}
      </div>
    </div>
  `;

  if (isLoggedIn) {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) logoutBtn.onclick = () => { clearSession(); toast("Utloggad."); navigate("welcome"); };
  }

  const searchInput = document.getElementById("feedSearch");
  const dropdown = document.getElementById("searchDropdown");
  let searchTimer = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      const q = searchInput.value.trim();
      if (q.length < 3) { dropdown.style.display = "none"; return; }
      searchTimer = setTimeout(() => feedSearch(q, dropdown, searchInput), 300);
    });
    searchInput.addEventListener("keydown", e => { if (e.key === "Escape") dropdown.style.display = "none"; });
  }
  document.addEventListener("click", e => {
    if (dropdown && !dropdown.contains(e.target) && e.target !== searchInput) dropdown.style.display = "none";
  });

  const nearBtn = document.getElementById("nearMeBtn");
  if (nearBtn) nearBtn.onclick = () => {
    if (!navigator.geolocation) { toast("Din webbläsare stödjer inte platsfunktion."); return; }
    nearBtn.textContent = "Söker...";
    navigator.geolocation.getCurrentPosition(pos => {
      fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json&accept-language=sv`)
        .then(r => r.json())
        .then(data => {
          const area = data.address?.suburb || data.address?.city || "din position";
          toast("Visar fastigheter nära " + area);
          nearBtn.innerHTML = '<i class="ti ti-current-location" style="font-size:15px;"></i> Nära mig';
        }).catch(() => { nearBtn.innerHTML = '<i class="ti ti-current-location" style="font-size:15px;"></i> Nära mig'; });
    }, () => { toast("Kunde inte hämta position."); nearBtn.innerHTML = '<i class="ti ti-current-location" style="font-size:15px;"></i> Nära mig'; }, { timeout: 8000 });
  };
}

// =========================
// PROPERTY VIEW (Besökarvy)
// =========================
function renderPropertyView() {
  const session = loadSession();
  const idStr = currentView.replace("property_", "");
  const prop = PROP_DATA[parseInt(idStr)];
  if (!prop) return navigate("feed");

  const state = loadState();
  const iLiked = !!state.myLikes?.[prop.id];
  const iInterested = !!state.myInterests?.[prop.id];

  app.innerHTML = `
    <div style="min-height:100vh;background:var(--page-bg);">
      <nav class="dashboard-nav">
        <div class="nav-left">
          <button onclick="navigate('feed')" class="btn-ghost" style="font-size:12px;padding:7px 13px;display:flex;align-items:center;gap:6px;">
            <i class="ti ti-arrow-left"></i> Tillbaka
          </button>
        </div>
        <div class="nav-right">
          <button class="btn-ghost" style="font-size:12px;padding:7px 13px;display:flex;align-items:center;gap:5px;" onclick="shareProperty('${prop.name}')">
            <i class="ti ti-share"></i> Dela
          </button>
        </div>
      </nav>

      <div style="position:relative;height:320px;overflow:hidden;">
        <img src="${prop.img}" alt="${prop.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />
        <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.5) 0%,transparent 50%);"></div>
        <div style="position:absolute;bottom:20px;left:20px;right:20px;">
          <div style="font-size:26px;font-weight:500;letter-spacing:-.02em;color:#fff;margin-top:8px;line-height:1.1;">${prop.name}</div>
          <div style="font-size:13px;color:rgba(255,255,255,.75);margin-top:4px;">${prop.meta}</div>
        </div>
      </div>

      <div style="max-width:680px;margin:0 auto;padding:24px 16px 100px;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:24px;">
          ${[{n:prop.likes,l:"Gillar"},{n:prop.interested,l:"Intresserade"},{n:Math.floor(prop.likes*3.2),l:"Visningar"}].map(s=>`
            <div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:12px;padding:16px;text-align:center;">
              <div style="font-size:24px;font-weight:500;color:var(--ink);">${s.n}</div>
              <div style="font-size:11px;color:var(--ink-muted);margin-top:3px;text-transform:uppercase;letter-spacing:.06em;">${s.l}</div>
            </div>
          `).join('')}
        </div>

        ${prop.price ? `<div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:14px;padding:20px;margin-bottom:16px;"><div style="font-size:12px;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px;">Pris</div><div style="font-size:28px;font-weight:500;color:var(--ink);">${prop.price}</div></div>` : ''}

        <div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:14px;padding:20px;margin-bottom:16px;">
          <div style="font-size:12px;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.07em;margin-bottom:10px;">Om fastigheten</div>
          <div style="font-size:14px;color:var(--ink-soft);line-height:1.7;">${prop.desc}</div>
        </div>

        <!-- Similar listings -->
        <div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:14px;padding:20px;margin-bottom:16px;">
          <div style="font-size:13px;font-weight:500;color:var(--ink);margin-bottom:14px;">Liknande objekt i området</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${PROP_DATA.filter(p=>p.id!==prop.id).slice(0,3).map(p=>`
              <div onclick="navigateProp(${p.id})" style="display:flex;gap:12px;align-items:center;cursor:pointer;padding:10px;border-radius:10px;border:0.5px solid rgba(17,24,39,.07);">
                <img src="${p.img}" style="width:56px;height:56px;border-radius:8px;object-fit:cover;flex-shrink:0;" />
                <div style="flex:1;min-width:0;">
                  <div style="font-size:13px;font-weight:500;color:var(--ink);">${p.name}</div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${p.meta}</div>
                </div>
                <i class="ti ti-chevron-right" style="font-size:16px;color:#D1D5DB;"></i>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div style="position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:0.5px solid rgba(17,24,39,.08);padding:12px 16px;display:flex;gap:10px;z-index:50;">
        <button id="propLikeBtn" onclick="propToggleLike(${prop.id})" style="flex:1;padding:13px;border-radius:12px;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;border:1.5px solid ${iLiked?'#2563eb':'rgba(17,24,39,.12)'};background:${iLiked?'#EFF6FF':'#fff'};color:${iLiked?'#2563eb':'#111827'};display:flex;align-items:center;justify-content:center;gap:8px;">
          <i class="ti ti-thumb-up"></i> ${iLiked ? 'Gillad' : 'Gilla'}
        </button>
        <button id="propInterestBtn" onclick="propToggleInterest(${prop.id})" style="flex:1;padding:13px;border-radius:12px;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;border:1.5px solid ${iInterested?'#B8233A':'rgba(17,24,39,.12)'};background:${iInterested?'#FDECEA':'#fff'};color:${iInterested?'#B8233A':'#111827'};display:flex;align-items:center;justify-content:center;gap:8px;">
          <i class="ti ti-star"></i> ${iInterested ? 'Intresserad' : 'Visa intresse'}
        </button>
      </div>
    </div>
  `;
}

// Utforska visar ännu exempelhus (PROP_DATA). Ett gillande av dem skulle
// hamna i den lokala listan och skrivas över av servern vid nästa hämtning,
// så hjärtat säger som det är i stället. Försvinner när demodatan gör det.
function feedToggleLike(btn, id) {
  toast("Det här är ett exempelhus. Gilla riktiga hus på kartan, så hamnar de bland dina sparade objekt.");
}

function dismissOnboarding() {
  const s = loadState();
  s.onboardingDone = true;
  saveState(s);
  document.getElementById("onboardingBar")?.remove();
}

async function shareProperty(name) {
  const url = APP_URL;
  const text = `${name} på ifound`;
  try {
    if (navigator.share) { await navigator.share({ title: text, url }); return; }
    await navigator.clipboard.writeText(url);
    toast("Länken är kopierad.");
  } catch (e) {
    if (e?.name !== "AbortError") toast("Kunde inte dela just nu.");
  }
}

function propToggleLike(id) {
  const session = loadSession();
  if (!session?.email) { openAuthModal('reg'); toast("Skapa konto för att gilla!"); return; }
  const s = loadState();
  s.myLikes = s.myLikes || {};
  const already = !!s.myLikes[id];
  if (already) { delete s.myLikes[id]; toast("Gillning borttagen."); }
  else { s.myLikes[id] = true; toast("Fastigheten är gillad!"); }
  saveState(s);
  renderPropertyView();
}

function propToggleInterest(id) {
  const session = loadSession();
  if (!session?.email) { openAuthModal('reg'); toast("Skapa konto för att visa intresse!"); return; }
  const s = loadState();
  s.myInterests = s.myInterests || {};
  const already = !!s.myInterests[id];
  if (already) { delete s.myInterests[id]; toast("Intresse borttaget."); }
  else {
    openInterestModal(PROP_DATA[id], String(id), PROP_DATA[id]?.name || '');
    return;
  }
  saveState(s);
  renderPropertyView();
}

// Varje checklist-steg leder till rätt ställe. Inget steg är obligatoriskt.
function runOnboardingStep(id) {
  switch (id) {
    case "role":    return reopenRolePicker();
    case "notify":  return toggleNotifyPref();
    case "claim":   return openClaimModal();
    case "wish":
      if (!loadState().ownerParcelId) { toast("Koppla din fastighet först, så kan du sätta ett önskepris."); return openClaimModal(); }
      document.getElementById("wishPriceInput")?.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("wishPriceInput")?.focus();
      return;
    case "photo": {
      const inp = document.getElementById("homeImageInput");
      if (inp) return inp.click();
      return toast(loadState().ownerParcelId ? "Profilen hämtas fortfarande — prova igen om en sekund." : "Koppla din fastighet först.");
    }
    case "area":    return openWatchDraw();
    case "likes":
    case "explore": return navigate("map");
  }
}

function reopenRolePicker() {
  const p = getProfile();
  // Tvinga fram väljaren igen även om rollen redan är satt
  saveProfile({ welcomeSkipped: false });
  const s = loadState();
  if (s.profile) { delete s.profile.role; saveState(s); }
  maybeShowWelcomeFlow();
}

function toggleNotifyPref() {
  const cur = getProfile().notify;
  const next = cur === true ? false : true;
  saveProfile({ notify: next });
  toast(next ? "Sparat. E-postnotiser kommer senare — tills vidare syns allt nytt på Min sida." : "Aviseringar av.");
  if (currentView === "dashboard") render();
}

function renderDashboard() {
  const session = loadSession();
  if (!session?.email) return navigate("welcome");
  const user    = getCurrentUser();   // namn från servern, bostadsprofil lokalt
  const state   = loadState();
  const ownerId = state.ownerParcelId;
  const ownerName = ownerId ? state.parcelNames?.[ownerId] || ownerId : null;
  const claimStatus = state.claimStatus || null;
  const homeStatus = getHomeStatus(state);
  const savedCount = sparadeObjektIds(state).all.length;
  // Dina områden visas för den som söker, och för alla som redan har ett.
  const visaOmraden = getProfile().role === "seeker" || (getProfile().watchedAreas || []).length > 0;
  const _og = ownerId ? GILLANDE[ownerId] : null;
  const ownerLikes = _og ? _og.antal : 0;
  const ownerInterests = ownerId && INTRESSE[ownerId] ? INTRESSE[ownerId].antal : 0;
  const homeProfile = getHomeProfile(user);
  const images = homeProfile.images || [];
  const bostadKlar = !!ownerId && !!MIN_BOSTAD && !MIN_BOSTAD.fel;
  const lokal = lokalBostad(user);
  // Text som bara finns lokalt fylls i som förslag; den sparas först när
  // ägaren trycker Spara.
  const forslagRubrik = bostadKlar && !homeProfile.title && !homeProfile.description ? lokal.title : "";
  const forslagText   = bostadKlar && !homeProfile.title && !homeProfile.description ? lokal.description : "";
  const lokalaBilder  = bostadKlar && !images.length ? lokal.images.slice(0, BOSTAD_MAX_BILDER) : [];

  const houseSvg = `<svg style="position:absolute;inset:0;width:100%;height:100%;" viewBox="0 0 960 280" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="960" height="280" fill="#1a2533"/><rect y="180" width="960" height="100" fill="#2a1a08"/><circle cx="840" cy="50" r="24" fill="#f5e6c8" opacity=".16"/><circle cx="840" cy="50" r="17" fill="#f5e6c8" opacity=".20"/><circle cx="75" cy="35" r="1.1" fill="white" opacity=".55"/><circle cx="200" cy="20" r="1" fill="white" opacity=".5"/><circle cx="360" cy="48" r="1.2" fill="white" opacity=".6"/><circle cx="520" cy="16" r="1" fill="white" opacity=".4"/><circle cx="650" cy="40" r="1.1" fill="white" opacity=".55"/><circle cx="770" cy="26" r="1" fill="white" opacity=".45"/><polygon points="18,182 48,105 78,182" fill="#0d1a0d"/><polygon points="42,182 74,112 106,182" fill="#101f10"/><polygon points="855,182 885,103 915,182" fill="#0d1a0d"/><polygon points="880,182 912,110 944,182" fill="#101f10"/><rect x="345" y="128" width="270" height="148" rx="2" fill="#2C1A0E"/><polygon points="320,133 480,55 640,133" fill="#1a0f06"/><rect x="560" y="64" width="24" height="44" rx="2" fill="#1a0f06"/><rect x="370" y="150" width="50" height="40" rx="3" fill="#3a2510"/><rect x="371" y="151" width="48" height="38" rx="2" fill="#B8233A" opacity=".22"/><line x1="395" y1="151" x2="395" y2="189" stroke="#2a1508" stroke-width="1.5"/><line x1="371" y1="170" x2="419" y2="170" stroke="#2a1508" stroke-width="1.5"/><rect x="437" y="150" width="50" height="40" rx="3" fill="#3a2510"/><rect x="438" y="151" width="48" height="38" rx="2" fill="#e8a060" opacity=".26"/><line x1="462" y1="151" x2="462" y2="189" stroke="#2a1508" stroke-width="1.5"/><line x1="438" y1="170" x2="486" y2="170" stroke="#2a1508" stroke-width="1.5"/><rect x="504" y="150" width="50" height="40" rx="3" fill="#3a2510"/><rect x="505" y="151" width="48" height="38" rx="2" fill="#B8233A" opacity=".16"/><line x1="529" y1="151" x2="529" y2="189" stroke="#2a1508" stroke-width="1.5"/><line x1="505" y1="170" x2="553" y2="170" stroke="#2a1508" stroke-width="1.5"/><rect x="430" y="190" width="40" height="86" rx="2" fill="#1a0f06"/><rect x="431" y="191" width="38" height="84" rx="1.5" fill="#B8233A" opacity=".13"/></svg>`;

  app.innerHTML = `
    <div class="dashboard-page">
      <nav class="dashboard-nav">
        <div class="nav-left">
          <div class="logo" onclick="navigate('welcome')" style="cursor:pointer;">
            <svg width="18" height="23" viewBox="0 0 64 78" fill="none"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
            <span class="logo-ord"><span class="logo-text">i<em>found</em></span>${HOME_SIGNATUR}</span>
          </div>
          <div class="nav-greeting">Hej, ${user?.name || ""}!</div>
        </div>
        <div class="nav-center">
          <button class="nav-tab" onclick="navigate('welcome')">Hem</button>
          <button class="nav-tab active" onclick="navigate('dashboard')">Min sida</button>
          ${UTFORSKA_PA ? `<button class="nav-tab" onclick="navigate('feed')">Utforska</button>` : ""}
          <button class="nav-tab" onclick="currentView='map';render();">Karta</button>
        </div>
        <div class="nav-right">
          <button class="btn-ghost" style="font-size:12px;padding:7px 13px;" id="logoutBtn">Logga ut</button>
        </div>
      </nav>
      <div class="dashboard-body">
        ${(() => {
          const p = getProfile();
          const role = p.role;
          const steps = onboardingSteps(role);
          const doneCount = steps.filter(x => x.done).length;
          const allDone = doneCount === steps.length;
          const roleLabel = role ? ROLES[role].label : null;

          const titles = {
            owner:  ["Din fastighet", "Min sida", "Se vad folk tycker om ditt hus och håll koll på intresset."],
            seeker: ["Din bevakning", "Min sida", "Husen du gillat och områdena du håller ett öga på."],
            curious:["Ditt ifound", "Min sida", "Husen du fastnat för — och nästa steg när du vill mer."],
          };
          const [eyebrow, title, sub] = titles[role] || ["Din profil", "Min sida", "Kom igång med några enkla steg."];

          return `
            <div class="page-eyebrow">${eyebrow}</div>
            <div class="page-title-row">
              <div class="page-title">${title}</div>
              ${role ? `<button class="role-chip" onclick="reopenRolePicker()"><i class="ti ${ROLES[role].icon}"></i> ${roleLabel} <i class="ti ti-chevron-down" style="font-size:12px;opacity:.6;"></i></button>` : ""}
            </div>
            <div class="page-sub">${sub}</div>

            ${loadState().claimStatus === "pending" && loadState().ownerParcelId ? `
            <div class="granskas-kort">
              <i class="ti ti-hourglass" aria-hidden="true"></i>
              <div>
                <strong>Vi granskar att du äger ${escapeHtmlBasic(loadState().parcelNames?.[loadState().ownerParcelId] || "fastigheten")}</strong>
                <span>Tills du är godkänd ser du inga meddelanden eller intressenter, och ingenting du gör här syns för andra. Du kan förbereda önskepris och bilder under tiden. Ladda upp ett dokument som visar att du äger fastigheten, så går det fortare.</span>
              </div>
            </div>` : ""}
            <div class="vagar">
              <button class="vag" onclick="navigate('map')">
                <span class="vag-ikon"><i class="ti ti-map-2" aria-hidden="true"></i></span>
                <span class="vag-text"><strong>Hitta huset du inte kan glömma</strong><em>Sök eller zooma in på kartan. Gilla eller visa intresse, så får ägaren veta.</em></span>
                <i class="ti ti-arrow-right vag-pil" aria-hidden="true"></i>
              </button>
              <button class="vag" onclick="openByggbar()">
                <span class="vag-ikon"><i class="ti ti-home-plus" aria-hidden="true"></i></span>
                <span class="vag-text"><strong>Var kan jag bygga?</strong><em>Rita ett område och se färdiga tomter och var en avstyckning är trolig.</em></span>
                <i class="ti ti-arrow-right vag-pil" aria-hidden="true"></i>
              </button>
              <button class="vag" onclick="navigate('welcome')">
                <span class="vag-ikon"><i class="ti ti-flame" aria-hidden="true"></i></span>
                <span class="vag-text"><strong>Se vad som händer just nu</strong><em>Husen med mest intresse, och hur ifound fungerar.</em></span>
                <i class="ti ti-arrow-right vag-pil" aria-hidden="true"></i>
              </button>
            </div>

            ${allDone ? "" : `
            <div class="setup-card">
              <div class="setup-head">
                <div>
                  <div class="setup-title">Bygg din sida</div>
                  <div class="setup-sub">${doneCount} av ${steps.length} klart · gör resten när du vill</div>
                </div>
                <div class="setup-ring" style="--pct:${Math.round(doneCount/steps.length*100)}">
                  <span>${Math.round(doneCount/steps.length*100)}%</span>
                </div>
              </div>
              <div class="setup-steps">
                ${steps.map(st => `
                  <button class="setup-step ${st.done ? "is-done" : ""}" ${st.done ? "disabled" : `onclick="runOnboardingStep('${st.id}')"`}>
                    <span class="setup-check"><i class="ti ${st.done ? "ti-circle-check-filled" : st.icon}"></i></span>
                    <span class="setup-step-text">
                      <strong>${st.label}</strong>
                      <em>${st.desc}</em>
                    </span>
                    ${st.done ? `<span class="setup-done-tag">Klart</span>` : `<i class="ti ti-arrow-right setup-step-arrow"></i>`}
                  </button>
                `).join("")}
              </div>
            </div>`}
          `;
        })()}

        <div class="hero-section">
          ${images.length ? `<img src="${images[0]}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" alt="Bostad" />` : houseSvg}
          <div class="hero-overlay"></div>
          ${bostadKlar && images.length < BOSTAD_MAX_BILDER ? `<button onclick="document.getElementById('homeImageInput').click()" style="position:absolute;top:14px;right:14px;z-index:3;background:rgba(255,255,255,.15);border:1.5px solid rgba(255,255,255,.4);color:#fff;border-radius:10px;padding:7px 13px;font-size:12px;font-weight:500;font-family:var(--font-body);cursor:pointer;display:flex;align-items:center;gap:6px;backdrop-filter:blur(8px);">
            <i class="ti ti-camera"></i> Lägg till bild
          </button>` : ""}
          <div class="hero-content">
            <div class="status-row">
              <button class="status-pill ${homeStatus === "passive" ? "active-passive" : ""}" id="sp-passive" onclick="setStatus('passive')">Passiv</button>
              <button class="status-pill ${homeStatus === "rent" ? "active-rent" : ""}" id="sp-rent" onclick="setStatus('rent')">Till uthyrning</button>
              <button class="status-pill ${homeStatus === "sale" ? "active-sale" : ""}" id="sp-sale" onclick="setStatus('sale')">Till salu</button>
            </div>
            <div class="hero-name">${ownerName || "Ingen fastighet kopplad ännu"}</div>
            <div class="hero-meta" id="hero-meta">${HOME_STATUS_META[homeStatus].desc}</div>
            <div class="hero-actions">
              ${ownerId ? `<button class="hero-btn primary" onclick="navigate('map')"><i class="ti ti-map-pin"></i> Visa i kartan</button>` : `<button class="hero-btn primary" onclick="openClaimModal()"><i class="ti ti-home-check"></i> Claima din fastighet</button>`}
              ${!ownerId && claimStatus === 'rejected' ? `<span style="background:rgba(181,87,60,.25);border:1.5px solid rgba(181,87,60,.5);color:#fff;border-radius:999px;padding:5px 13px;font-size:11px;font-weight:500;display:flex;align-items:center;gap:6px;"><i class="ti ti-x" style="font-size:13px;"></i> Ansökan om ${escapeHtmlBasic(state.claimAvslagen || "fastigheten")} avslogs</span>` : ''}
              ${ownerId && claimStatus === 'pending' ? `<span style="background:rgba(255,255,255,.15);border:1.5px solid rgba(255,255,255,.3);color:#fff;border-radius:999px;padding:5px 13px;font-size:11px;font-weight:500;display:flex;align-items:center;gap:6px;"><i class="ti ti-clock" style="font-size:13px;"></i> Verifieras inom 24h</span>` : ''}
              ${ownerId && claimStatus === 'verified' ? `<span style="background:rgba(22,163,74,.2);border:1.5px solid rgba(22,163,74,.4);color:#fff;border-radius:999px;padding:5px 13px;font-size:11px;font-weight:500;display:flex;align-items:center;gap:6px;"><i class="ti ti-check" style="font-size:13px;"></i> Godkänd ägare${(MITT_AGARSKAP?.niva || 0) >= 1 ? " · dokument kontrollerat" : ""}</span>` : ''}
              ${ownerId ? `<button class="hero-btn" id="clearOwnerBtn"><i class="ti ti-switch-horizontal"></i> Byt fastighet</button>` : ""}
            </div>
          </div>
        </div>

        <div class="stats-strip">
          <div class="stat-tile"><div class="stat-icon"><i class="ti ti-thumb-up"></i></div><div><div class="stat-num" id="ownerLikesNum">${ownerLikes}</div><div class="stat-lbl">Gillar</div></div></div>
          <div class="stat-tile"><div class="stat-icon"><i class="ti ti-star"></i></div><div><div class="stat-num" id="ownerIntNum">${ownerInterests}</div><div class="stat-lbl">Intresserade</div></div></div>
          <button class="stat-tile stat-tile-btn" onclick="currentView='saved';render();"><div class="stat-icon"><i class="ti ti-heart"></i></div><div><div class="stat-num" id="savedCountNum">${savedCount}</div><div class="stat-lbl">Sparade objekt</div></div><i class="ti ti-chevron-right stat-tile-arrow"></i></button>
        </div>

        ${visaOmraden ? bevakningarKortHtml() : ""}

        <div class="two-col">
          <div>
            <div class="card">
              <div class="card-title">Bostadsprofil</div>
              ${!ownerId || MIN_BOSTAD === null ? `
              <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;margin-bottom:4px;">
                Koppla din fastighet först. Sedan kan du skriva några rader och lägga upp bilder, som visas för den som klickar på huset.
              </div>` : MIN_BOSTAD === undefined ? `
              <div style="font-size:12.5px;color:var(--ink-muted);">Hämtar profilen…</div>` : MIN_BOSTAD.fel ? `
              <div style="font-size:12.5px;color:var(--clay);line-height:1.6;">Kunde inte hämta profilen just nu. Ladda om sidan om en stund.</div>` : `
              <div style="font-size:12px;line-height:1.55;margin-bottom:12px;padding:9px 11px;border-radius:9px;background:var(--green-50);color:var(--ink-soft);display:flex;gap:8px;align-items:flex-start;">
                <i class="ti ${MIN_BOSTAD.dold ? "ti-eye-off" : "ti-eye"}" style="font-size:15px;flex-shrink:0;margin-top:1px;"></i>
                <span>${claimStatus !== "verified"
                  ? "Syns för andra i kartpanelen när ditt ägarskap är godkänt."
                  : MIN_BOSTAD.dold
                    ? "Dold för andra just nu medan en anmälan granskas."
                    : "Syns för alla som klickar på huset på kartan."}
                  Skriv inte telefonnummer, e-post eller länkar — den som är intresserad når dig via ifound.</span>
              </div>
              <div class="field-group" style="margin-bottom:12px;"><label class="label">Rubrik</label><input id="homeTitleInput" class="input" maxlength="80" placeholder="Ex. Rymlig villa nära skogen" value="${escapeHtmlBasic(homeProfile.title || forslagRubrik)}" /></div>
              <div class="field-group" style="margin-bottom:12px;"><label class="label">Beskrivning</label><textarea id="homeDescriptionInput" class="input" maxlength="1500" placeholder="Vad är speciellt med huset och platsen?">${escapeHtmlBasic(homeProfile.description || forslagText)}</textarea></div>
              ${forslagRubrik || forslagText ? `<div style="font-size:11px;color:var(--ink-muted);margin:-6px 0 12px;">Texten ovan är din tidigare sparade text. Tryck Spara profil så hamnar den på kontot.</div>` : ""}
              <div class="field-group" style="margin-bottom:12px;">
                <label class="label">Bilder (max ${BOSTAD_MAX_BILDER})</label>
                <div class="img-grid">
                  ${homeProfile.bilder.map((b, i) => `<div class="img-filled" style="position:relative;"><img src="${bildUrl(b.sokvag)}" alt="Bild ${i+1}" /><button class="remove-img-btn" data-id="${escapeHtmlBasic(b.id)}" style="position:absolute;bottom:6px;right:6px;background:rgba(17,24,39,.75);color:#fff;border:none;border-radius:999px;padding:4px 9px;font-size:11px;cursor:pointer;">Ta bort</button></div>`).join("")}
                  ${Array.from({ length: Math.max(0, BOSTAD_MAX_BILDER - images.length) }).map(() => `<div class="img-slot" onclick="document.getElementById('homeImageInput').click()"><i class="ti ti-plus"></i>Lägg till</div>`).join("")}
                </div>
                ${lokalaBilder.length ? `
                <button id="flyttaLokalaBilderBtn" class="btn-ghost" style="margin-top:8px;font-size:12px;padding:7px 12px;display:flex;align-items:center;gap:6px;">
                  <i class="ti ti-cloud-upload"></i> Lägg upp ${lokalaBilder.length === 1 ? "bilden" : `de ${lokalaBilder.length} bilderna`} du sparade tidigare
                </button>` : ""}
                <input id="homeImageInput" type="file" accept="image/*" multiple style="display:none;" />
              </div>
              ${faktaFormularHtml(MIN_BOSTAD.fakta)}`}
              <div class="extra-form${homeStatus === "rent" ? " show" : ""}" id="rent-extra">
                <div class="card-title" style="font-size:13px;margin-bottom:10px;">Uthyrningsdetaljer</div>
                ${(() => {
                  // Fälten var attrapper — utan id, och sparknappen plockade
                  // bara upp titel och beskrivning. Nu skriver de till samma
                  // uthyrningsobjekt som kalendern läser, så tillgängligheten
                  // står på ETT ställe. Kontraktstypen avgör läget: korttid
                  // ger dagkalender, förstahand och andrahand ger ett datum.
                  const rr = getRental(ownerId) || {};
                  const kort = rr.mode === RENTAL_MODES.KORTTID;
                  const kt = rr.contractType || (kort ? "Korttid" : "Förstahand");
                  return `
                <div class="two-fields">
                  <div class="field-group">
                    <label class="label">${kort ? "Pris/natt" : "Hyra/månad"}</label>
                    <input class="input" id="rentalPrice" inputmode="numeric" placeholder="${kort ? "1 400 kr" : "12 000 kr"}" value="${rr.price || ""}" />
                  </div>
                  <div class="field-group">
                    <label class="label">Kontraktstyp</label>
                    <select class="input" id="rentalContract" onchange="setRentalContract('${ownerId}', this.value)">
                      ${["Förstahand","Andrahand","Korttid"].map(o => `<option ${o === kt ? "selected" : ""}>${o}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field-group">
                    <label class="label">Antal rum</label>
                    <input class="input" id="rentalRooms" inputmode="numeric" placeholder="5 rum" value="${rr.rooms || ""}" />
                  </div>
                  ${kort ? `
                  <div class="field-group">
                    <label class="label">Minsta antal nätter</label>
                    <input class="input" id="rentalMinNights" inputmode="numeric" placeholder="2" value="${rr.minNights || ""}" />
                  </div>` : `
                  <div class="field-group">
                    <label class="label">Tillgänglig från</label>
                    <input class="input" type="date" id="rentalFrom" value="${rr.from || ""}" />
                  </div>`}
                </div>
                ${kort ? `<div class="rental-hint" style="margin-top:2px;">Vilka dagar som är lediga väljer du i kalendern under Uthyrning.</div>` : ""}`;
                })()}
              </div>
              <div class="extra-form${homeStatus === "sale" ? " show" : ""}" id="sale-extra">
                <div class="card-title" style="font-size:13px;margin-bottom:10px;">Försäljningsdetaljer</div>
                <div class="two-fields">
                  <div class="field-group"><label class="label">Visningsdatum</label><input class="input" type="date" /></div>
                </div>
              </div>
              ${bostadKlar ? `<button class="save-btn" id="saveHomeProfileBtn">Spara profil</button>` : ""}
            </div>
          </div>
          <div>
            ${ownerId ? (() => {
              const m = MITT_AGARSKAP || {};
              const niva = m.niva || 0;
              const inner = niva >= 1
                ? `<div style="display:flex;gap:10px;align-items:flex-start;">
                     <i class="ti ti-shield-check" style="font-size:20px;color:var(--green-600);flex-shrink:0;"></i>
                     <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;">
                       <strong style="color:var(--ink);">Dokument kontrollerat${m.kontrollerad ? " " + new Date(m.kontrollerad).toLocaleDateString("sv-SE") : ""}.</strong>
                       Önskepris och "till salu" kan visas för andra. Dokumentet är raderat.
                     </div>
                   </div>`
                : m.har_bevis
                ? `<div style="display:flex;gap:10px;align-items:flex-start;">
                     <i class="ti ti-clock" style="font-size:20px;color:var(--honey);flex-shrink:0;"></i>
                     <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;">
                       <strong style="color:var(--ink);">${escapeHtmlBasic(BEVIS_NAMN[m.bevis_typ] || "Dokument")} uppladdat.</strong>
                       Vi kontrollerar det mot fastighetsregistret och raderar det sedan.
                     </div>
                   </div>
                   <button id="bevisBytBtn" style="background:none;border:none;padding:8px 0 0;font-size:12px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);">Byt dokument</button>
                   <div id="bevisForm" style="display:none;margin-top:8px;">${bevisValjareHtml("dashBevis")}<button class="save-btn" id="bevisSparaBtn" style="margin-top:10px;">Ladda upp</button></div>`
                : `<div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;margin-bottom:12px;">
                     Ladda upp ett dokument som visar att du äger fastigheten. Det krävs för att önskepris och "till salu" ska synas för andra, och raderas när vi kontrollerat det.
                   </div>
                   <div id="bevisForm">${bevisValjareHtml("dashBevis")}<button class="save-btn" id="bevisSparaBtn" style="margin-top:10px;">Ladda upp</button></div>`;
              return `<div class="card" style="margin-bottom:12px;"><div class="card-title">Bevis för ägandet</div>${inner}</div>`;
            })() : ""}
            ${ownerId ? (() => {
              const wp = (state.wishPrices || {})[ownerId] || {};
              const amount = wp.amount || "";
              const visible = !!wp.visible;
              return `
            <div class="card wish-card" style="margin-bottom:12px;">
              <div class="card-title">Önskepris</div>
              <div class="wish-intro">
                Din fastighet är <strong>inte</strong> till salu. Men anger du vad du skulle kunna tänka dig att sälja för vet den som är intresserad om det är någon idé att höra av sig — och du slipper bud som ligger långt under.
              </div>

              <div class="wish-input-row">
                <input id="wishPriceInput" class="input" inputmode="numeric" placeholder="t.ex. 4 200 000" value="${amount}" />
                <span class="wish-suffix">kr</span>
              </div>

              <div class="wish-val" role="radiogroup" aria-label="Vem ser priset?">
                <div class="wish-val-rubrik">Vem ser priset?</div>
                <label class="wish-val-alt">
                  <input type="radio" name="wishVis" value="privat" ${visible ? "" : "checked"} />
                  <span>
                    <strong><i class="ti ti-lock" aria-hidden="true"></i> Bara jag</strong>
                    <em>Ingen annan ser priset. Det är din egen gräns att gå efter.</em>
                  </span>
                </label>
                <label class="wish-val-alt">
                  <input type="radio" name="wishVis" value="visa" ${visible ? "checked" : ""} />
                  <span>
                    <strong><i class="ti ti-tag" aria-hidden="true"></i> Alla som tittar på huset</strong>
                    <em>Priset syns som en prislapp på kartan och på husets sida.${(MITT_AGARSKAP?.niva || 0) >= 1 ? "" : " Den visas när ditt ägarskap är kontrollerat."}</em>
                  </span>
                </label>
              </div>

              <button class="save-btn" id="saveWishPriceBtn">Spara önskepris</button>

              ${wp.updatedAt ? `<div class="wish-meta">Senast ändrat ${new Date(wp.updatedAt).toLocaleDateString("sv-SE")}</div>` : ""}
            </div>
            ${renderRentalOwnerCard(ownerId)}`;
            })() : ""}
            ${samtalKortHtml()}
            ${profilKortHtml()}
            <div class="card" style="margin-bottom:12px;">
              <div class="card-title">Aktivitet</div>

              <div class="act-row"><div class="act-dot"></div>Utforska fastigheter på kartan</div>
              <div class="act-row"><div class="act-dot"></div>Markera intresse på objekt du gillar</div>
              <div class="act-row"><div class="act-dot"></div>Tryck på ditt hus på kartan och välj "Är det här ditt hus?"</div>
              <div class="act-row"><div class="act-dot"></div>Se vem som är intresserad av din bostad</div>
            </div>
            <div class="card">
              <div class="card-title">Snabblänkar</div>
              <button class="quick-btn" onclick="navigate('map')"><i class="ti ti-map-2"></i> Till kartan</button>
              <button class="quick-btn" onclick="toast('Inställningar kommer snart!')"><i class="ti ti-settings"></i> Kontoinställningar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("logoutBtn").onclick = () => { clearSession(); toast("Utloggad."); navigate("welcome"); };

  // Visa välkomstflödet för den som inte valt roll ännu
  maybeShowWelcomeFlow();

  // Gillandena på den egna fastigheten kommer från servern. Siffran patchas
  // på plats — en full omritning hade kastat bort det man skrivit i profilen.
  if (ownerId && !_gillandeHamtat.has(ownerId)) {
    _gillandeHamtat.add(ownerId);
    _intresseHamtat.add(ownerId);
    hamtaIntressen([ownerId]).then(() => {
      const el = document.getElementById("ownerIntNum");
      if (el && INTRESSE[ownerId]) el.textContent = INTRESSE[ownerId].antal;
    });
    hamtaGillanden([ownerId]).then(() => {
      if (!GILLANDE[ownerId]) return;   // misslyckad hämtning: behåll gamla siffran, ingen loop
      const el = document.getElementById("ownerLikesNum");
      if (el) el.textContent = GILLANDE[ownerId].antal;
    });
  }

  // Dina områden: hämtas och patchas på plats, av samma skäl som siffrorna.
  if (visaOmraden && !MINA_BEVAKNINGAR) {
    hamtaBevakningar().then(() => {
      const el = document.getElementById("watchCard");
      if (!el) return;
      if (!MINA_BEVAKNINGAR) {   // misslyckad hämtning: ingen omritning, ingen loop
        const l = document.getElementById("watchLoading");
        if (l) l.textContent = "Kunde inte hämta dina områden just nu.";
        return;
      }
      el.outerHTML = bevakningarKortHtml();
    });
  }

  // Meddelanden: hämtas och patchas på plats.
  if (MINA_SAMTAL === null && KONTO) {
    hamtaMinaSamtal().then(() => {
      if (MINA_SAMTAL === null) return;   // misslyckad hämtning: ingen loop
      const el = document.getElementById("samtalKort");
      if (el) el.outerHTML = samtalKortHtml();
    });
  }

  // Räknaren för Sparade objekt: samma källa som listan. Patchas på plats
  // av samma skäl som gillar-siffran ovan.
  if (!MINA_GILLANDEN) {
    hamtaMinaGillanden().then(() => {
      if (!MINA_GILLANDEN) return;   // misslyckad hämtning: behåll lokala siffran
      const el = document.getElementById("savedCountNum");
      if (el) el.textContent = sparadeObjektIds().all.length;
    });
  }

  const clearBtn = document.getElementById("clearOwnerBtn");
  if (clearBtn) clearBtn.onclick = async () => {
    const st0 = loadState();
    const bet = st0.parcelNames?.[st0.ownerParcelId] || "fastigheten";
    const vad = st0.claimStatus === "verified" ? "ditt ägarskap av" : "din ansökan om";
    if (!confirm(`Avsluta ${vad} ${bet}? Du kan ansöka om en annan fastighet efteråt.`)) return;
    const { data: fil, error } = await sbKlient().rpc("avsluta_agarskap");
    if (error) { toast("Kunde inte avsluta just nu. Försök igen."); return; }
    if (fil) await raderaBevisfil(fil);
    await rensaMinaBostadsbilder();   // profilen hörde till det gamla ägarskapet
    if (st0.ownerParcelId) glomBostad(st0.ownerParcelId);
    await hamtaMittAgarskap();
    toast("Klart. Välj din fastighet på kartan.");
    render();
  };

  // Ägarskapet hämtas vid inloggning. Har det inte hunnit hämtas (eller
  // ändrats av admin sedan dess) ritas sidan om en gång när svaret kommer.
  if (MITT_AGARSKAP === undefined) {
    hamtaMittAgarskap().then(andrat => {
      if (andrat && currentView === "dashboard") render();
    });
  }

  const bevisByt = document.getElementById("bevisBytBtn");
  if (bevisByt) bevisByt.onclick = () => {
    const f = document.getElementById("bevisForm");
    if (f) f.style.display = "block";
    bevisByt.style.display = "none";
  };
  const bevisSpara = document.getElementById("bevisSparaBtn");
  if (bevisSpara) bevisSpara.onclick = async () => {
    const fil = document.getElementById("dashBevisFil")?.files?.[0];
    const typ = document.getElementById("dashBevisTyp")?.value || "annat";
    if (!fil) { toast("Välj en fil först."); return; }
    bevisSpara.disabled = true; bevisSpara.textContent = "Laddar upp…";
    const ok = await laddaUppBevis(fil, typ);
    bevisSpara.disabled = false; bevisSpara.textContent = "Ladda upp";
    if (ok) { toast("Dokumentet är uppladdat. Vi kontrollerar det och raderar det sedan."); render(); }
  };

  const wishBtn = document.getElementById("saveWishPriceBtn");
  if (wishBtn) wishBtn.onclick = async () => {
    const raw = document.getElementById("wishPriceInput").value;
    const visible = document.querySelector('input[name="wishVis"]:checked')?.value === "visa";
    const digits = String(raw).replace(/\D/g, "");
    if (!loadState().ownerParcelId) return;
    const num = digits ? parseInt(digits, 10) : null;
    if (num !== null && num < 10000) { toast("Ange priset i kronor, till exempel 4 200 000."); return; }

    wishBtn.disabled = true;
    const { error } = await sbKlient().rpc("spara_onskepris", { pris: num, synligt: visible });
    wishBtn.disabled = false;
    if (error) {
      toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte spara önskepriset just nu.");
      return;
    }
    await hamtaMittAgarskap();
    const niva = MITT_AGARSKAP?.niva || 0;
    toast(num === null ? "Önskepriset är borttaget."
      : !visible ? "Önskepriset sparat — bara du ser det."
      : niva >= 1 ? "Önskepriset sparat och synligt för intressenter."
      : "Önskepriset sparat. Det syns för andra när ditt dokument är kontrollerat.");
    render();
  };

  const rentalBtn = document.getElementById("saveRentalBtn");
  if (rentalBtn) rentalBtn.onclick = () => {
    const st = loadState();
    const pid = st.ownerParcelId;
    if (!pid) return;
    const visible = document.getElementById("rentalVisible")?.checked || false;
    const note = document.getElementById("rentalNote")?.value?.trim() || "";
    const patch = { visible, note };

    // Datum och hyra bor i Uthyrningsdetaljer och sparas med profilknappen.
    // Här sparas bara det som hör till tillgängligheten: synlighet och villkor.
    saveRental(pid, patch);
    toast(visible ? "Uthyrningen sparad. Den syns för andra när uthyrning öppnas." : "Uthyrningen sparad — bara du ser den.");
    render();
  };

  // Formatera med tusentalsavgränsare medan man skriver
  const wishInput = document.getElementById("wishPriceInput");
  if (wishInput) wishInput.addEventListener("input", () => {
    const d = wishInput.value.replace(/\D/g, "");
    wishInput.value = d ? parseInt(d, 10).toLocaleString("sv-SE") : "";
  });

  // Bostadsprofilen hämtas när Min sida öppnas med en kopplad fastighet,
  // och sidan ritas om en gång när svaret kommer (även vid fel — då står
  // ett felmeddelande i stället för formuläret, och ingen ny hämtning görs).
  if (ownerId && MIN_BOSTAD === undefined && !_minBostadPagar) {
    _minBostadPagar = true;
    hamtaMinBostad().finally(() => {
      _minBostadPagar = false;
      if (currentView === "dashboard") render();
    });
  }

  kopplaFaktaFormular();
  const sparaBtn = document.getElementById("saveHomeProfileBtn");
  if (sparaBtn) sparaBtn.onclick = async () => {
    const titel = document.getElementById("homeTitleInput")?.value.trim() ?? "";
    const text  = document.getElementById("homeDescriptionInput")?.value.trim() ?? "";
    sparaBtn.disabled = true;
    let fakta;
    try { fakta = samlaFakta(); } catch (e) { toast(e.message); return; }
    if (fakta) {
      // Fakta först: blir något fel ligger allt kvar i formuläret.
      const { error } = await sbKlient().rpc("spara_bostad_fakta", { fakta_in: fakta });
      if (error) { sparaBtn.disabled = false; toast(svenskFel(error, "Kunde inte spara fakta om huset just nu.")); return; }
    }
    const ok = await sparaMinBostad(titel, text);
    sparaBtn.disabled = false;
    if (!ok) return;   // felet är redan visat; texten ligger kvar i rutorna

    // Uthyrningsfälten hör till fastigheten, inte till användarprofilen, och
    // sparas (fortfarande lokalt) i uthyrningsobjektet.
    const pid = loadState().ownerParcelId;
    if (pid) {
      const num = (id) => {
        const v = document.getElementById(id)?.value;
        if (v == null || v === "") return null;
        const d = String(v).replace(/\D/g, "");
        return d ? parseInt(d, 10) : null;
      };
      const patch = { price: num("rentalPrice"), rooms: num("rentalRooms") };
      const fromEl = document.getElementById("rentalFrom");
      if (fromEl) patch.from = fromEl.value || null;
      const minN = document.getElementById("rentalMinNights");
      if (minN) patch.minNights = num("rentalMinNights");
      saveRental(pid, patch);
      glomBostad(pid);   // kartpanelen ska visa den nya texten
    }

    toast("Bostadsprofilen är sparad."); render();
  };

  // Lägger upp bilder i tur och ordning tills det tar stopp (max tre).
  async function laggUppBilder(dataUrls) {
    let lagda = 0;
    for (const d of dataUrls) {
      if ((MIN_BOSTAD?.bilder?.length || 0) + lagda >= BOSTAD_MAX_BILDER) {
        toast(`Du kan ha högst ${BOSTAD_MAX_BILDER} bilder.`); break;
      }
      if (!(await laddaUppBostadsbild(d))) break;
      lagda++;
    }
    await hamtaMinBostad();
    glomBostad(ownerId);
    if (lagda) toast(lagda === 1 ? "Bilden är uppladdad." : `${lagda} bilder är uppladdade.`);
    render();
    return lagda;
  }

  document.getElementById("homeImageInput")?.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    toast("Laddar upp…");
    let urls;
    try { urls = await Promise.all(files.slice(0, BOSTAD_MAX_BILDER).map(readImageAsDataUrl)); }
    catch (err) {
      console.error("Bilden gick inte att läsa:", err);
      toast("Kunde inte läsa bilden — prova en annan.");
      return;
    }
    await laggUppBilder(urls);
  });

  const flyttaBtn = document.getElementById("flyttaLokalaBilderBtn");
  if (flyttaBtn) flyttaBtn.onclick = async () => {
    flyttaBtn.disabled = true;
    const lagda = await laggUppBilder(lokalaBilder);
    if (lagda) {
      // Uppe på servern: de lokala kopiorna behövs inte längre.
      const u = getCurrentUser();
      if (u?.homeProfile) { u.homeProfile = { ...u.homeProfile, images: [] }; saveCurrentUser(u); }
    }
  };

  document.querySelectorAll(".remove-img-btn").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Ta bort bilden?")) return;
      btn.disabled = true;
      const ok = await taBortBostadsbild(btn.dataset.id);
      if (!ok) { btn.disabled = false; return; }
      await hamtaMinBostad();
      glomBostad(ownerId);
      toast("Bilden är borttagen."); render();
    };
  });

  document.getElementById("sp-passive").onclick = () => setStatus("passive");
  document.getElementById("sp-rent").onclick    = () => setStatus("rent");
  document.getElementById("sp-sale").onclick    = () => setStatus("sale");
}

function setStatus(m) {
  // Sparas direkt (som toggleNotifyPref) i stället för att vänta på
  // "Spara profil" — statusknapparna är ett omkopplarläge, inte ett
  // formulärfält, så det ska inte krävas ett extra klick för att det
  // ska sitta.
  saveHomeStatus(m);
  if (KONTO && loadState().ownerParcelId) {
    sbKlient().rpc("spara_hemstatus", { ny_status: m }).then(({ error }) => {
      if (error) { toast("Kunde inte spara statusen på servern just nu."); return; }
      const niva = MITT_AGARSKAP?.niva || 0;
      if (m === "rent") toast("Sparat. Uthyrning visas för andra först när BankID finns på plats — förbered gärna redan nu.");
      else if (m === "sale" && niva < 1) toast("Sparat. \"Till salu\" syns för andra när ditt dokument är kontrollerat.");
      hamtaMittAgarskap();
    });
  }

  ["passive","rent","sale"].forEach(x => { const b = document.getElementById("sp-"+x); if(b) b.className="status-pill"; });
  const b = document.getElementById("sp-"+m); if(b) b.classList.add("active-"+m);
  const hm = document.getElementById("hero-meta"); if(hm) hm.textContent = HOME_STATUS_META[m].desc;
  const re = document.getElementById("rent-extra"); if(re) re.classList.toggle("show", m==="rent");
  const se = document.getElementById("sale-extra"); if(se) se.classList.toggle("show", m==="sale");
}

// =========================
// MAP VIEW
// =========================
function renderMapView() {
  const session = loadSession();
  const savedMode = loadSavedMapMode();
  const isLoggedIn = !!session?.email;

  app.innerHTML = `
    <div class="map-shell">
      <nav class="dashboard-nav">
        <div class="nav-left">
          <div class="logo" onclick="navigate('welcome')" style="cursor:pointer;">
            <svg width="18" height="23" viewBox="0 0 64 78" fill="none"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
            <span class="logo-ord"><span class="logo-text">i<em>found</em></span>${HOME_SIGNATUR}</span>
          </div>
          ${isLoggedIn ? `<div class="nav-greeting">Hej, ${getCurrentUser()?.name || ""}!</div>` : ''}
        </div>
        <div class="nav-center">
          ${isLoggedIn ? `<button class="nav-tab" onclick="navigate('dashboard')">Min sida</button>` : ''}
          ${UTFORSKA_PA ? `<button class="nav-tab" onclick="currentView='feed';render();">Utforska</button>` : ""}
          <button class="nav-tab active">Karta</button>
          <button class="nav-tab" onclick="navigate('buildNew')">Bygga nytt hus</button>
        </div>
        <div class="nav-right">
          ${isLoggedIn
            ? `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" id="logoutBtnMap">Logga ut</button>`
            : `<button class="btn-ghost" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('login')">Logga in</button>
               <button class="btn-primary" style="font-size:12px;padding:7px 13px;" onclick="openAuthModal('reg')">Kom igång</button>`
          }
        </div>
      </nav>
    <div class="map-page">
      <div class="map-overlay map-tl">
        <div class="glass-card map-search">
          <input id="addressSearch" class="map-search-input" placeholder="Sök adress eller fastighet..." />
          <button id="searchBtn" class="map-search-btn"><i class="ti ti-search" aria-hidden="true"></i></button>
          <div id="searchDropdown" style="display:none;position:absolute;top:calc(100% + 8px);left:0;right:0;background:#fff;border:0.5px solid rgba(17,24,39,.10);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.10);z-index:100;overflow:hidden;max-height:280px;overflow-y:auto;"></div>
        </div>
      </div>

      <div class="map-overlay map-tr">
        <div class="glass-card map-toolbar">
          <button id="nearMeMapBtn" class="toolbar-btn"><i class="ti ti-current-location" aria-hidden="true"></i> Nära mig</button>
          <button class="toolbar-btn bygg-btn" onclick="startByggbar()" title="Var kan jag bygga?" aria-label="Var kan jag bygga?"><i class="ti ti-home-plus" aria-hidden="true"></i><span class="bygg-btn-text"> Var kan jag bygga?</span></button>
          <button id="toggleMapStyleBtn" class="toolbar-btn">Kartvy</button>
        </div>
      </div>

      <div class="map-overlay map-bl">
        <div class="glass-card map-brand">
          <div class="map-brand-name">i<em>found</em></div>
          <div class="map-brand-sub" id="mapStatus">Laddar fastigheter...</div>
        </div>
      </div>

      <div class="map-wrap"><div id="map"></div></div>
      <div id="panel" class="panel hidden"></div>
    </div>
    </div>
    <style>
      .ifound-popup .leaflet-popup-content-wrapper {
        border-radius: 14px;
        box-shadow: 0 8px 32px rgba(17,24,39,.15);
        padding: 0;
        overflow: hidden;
      }
      .ifound-popup .leaflet-popup-content { margin: 0 !important; width: auto !important; }
      .ifound-popup .leaflet-popup-tip-container { margin-top: -1px; }
      .ifound-popup .leaflet-popup-tip { background: #fff; }
      .ifound-popup .leaflet-popup-close-button { color: #fff !important; font-size: 18px !important; padding: 6px 8px !important; z-index: 10; text-shadow: 0 1px 3px rgba(0,0,0,.5); }

    </style>
  `;

  ensureMapMounted();

  // Sync base layer
  ["map","satellite"].forEach(k => {
    if (baseLayers[k] && map.hasLayer(baseLayers[k]) && currentBase !== k) map.removeLayer(baseLayers[k]);
  });
  if (baseLayers[currentBase] && !map.hasLayer(baseLayers[currentBase])) {
    baseLayers[currentBase].addTo(map);
  }

  // Fastigheter hämtas per kartvy. Det som redan hämtats i sessionen visas direkt.
  autoLoadCentrum();

  // Controls
  document.getElementById("toggleMapStyleBtn").onclick = () => {
    if (!map) return;
    if (baseLayers[currentBase] && map.hasLayer(baseLayers[currentBase])) map.removeLayer(baseLayers[currentBase]);
    currentBase = currentBase === "map" ? "satellite" : "map";
    baseLayers[currentBase].addTo(map);
    document.getElementById("toggleMapStyleBtn").textContent = currentBase === "map" ? "Flygfoto" : "Kartvy";
  };

  document.getElementById("modeSelect")?.addEventListener("change", e => {
    if (e.target.value === "owner" && !loadSession()?.email) {
      e.target.value = "visitor";
      openAuthModal("reg");
      toast("Skapa ett konto för att claima din fastighet!");
      return;
    }
    saveMapMode(e.target.value); closePanel(); redrawLayer();
  });

  if (isLoggedIn) {
    const logoutBtn = document.getElementById("logoutBtnMap");
    if (logoutBtn) logoutBtn.onclick = () => { clearSession(); toast("Utloggad."); navigate("welcome"); };
  }

  document.getElementById("nearMeMapBtn").onclick = () => {
    const btn = document.getElementById("nearMeMapBtn");
    if (!navigator.geolocation) { toast("Din webbläsare stödjer inte platsfunktion."); return; }
    if (!map) { toast("Kartan är inte laddad ännu."); return; }
    btn.textContent = "Söker...";
    btn.disabled = true;
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        map.setView([lat, lng], 16);
        if (locateMarker) { try { locateMarker.remove(); } catch {} }
        locateMarker = L.circleMarker([lat, lng], {
          radius: 10, weight: 3, color: "#B8233A", fillColor: "#B8233A", fillOpacity: 0.9
        }).addTo(map);
        toast("Visar fastigheter nära dig.");
        btn.innerHTML = '<i class="ti ti-current-location" aria-hidden="true"></i> Nära mig';
        btn.disabled = false;
      },
      () => {
        toast("Kunde inte hämta din position — kontrollera att platsbehörighet är tillåten.");
        btn.innerHTML = '<i class="ti ti-current-location" aria-hidden="true"></i> Nära mig';
        btn.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Search with autocomplete
  const searchInput = document.getElementById("addressSearch");
  const dropdown   = document.getElementById("searchDropdown");
  let searchTimer  = null;

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim();
    clearTimeout(searchTimer);
    if (q.length < 3) { dropdown.style.display = "none"; return; }
    searchTimer = setTimeout(() => mapSearch(q, dropdown, searchInput), 300);
  });

  searchInput.addEventListener("keydown", e => {
    if (e.key === "Escape") { dropdown.style.display = "none"; }
    if (e.key === "Enter") {
      const first = dropdown.querySelector("div[data-idx]");
      if (first) first.click();
    }
  });

  document.addEventListener("click", e => {
    if (!dropdown.contains(e.target) && e.target !== searchInput) dropdown.style.display = "none";
  });

  setTimeout(() => {
    try { map.invalidateSize(); } catch {}
    addClaimedMarkers();
    schemalaggAgareIVy();
    consumePendingArea();
  }, 120);
}


// =========================
// CUSTOM MARKERS
// =========================

// Ägarmarkörerna kommer från servern (agare_bbox). De påhittade demoägarna
// (CLAIMED_PROPS, OWNER_PARCEL_COORDS) är borttagna 16 oktober.

let markerLayer = null;

// Kartnålar för fastigheter med ägare på ifound (14 nov 2026).
// Alla är ifound-röda. Har ägaren ett synligt önskepris får nålen en
// prislapp med beloppet, så att den syns när man spanar över ett område.
const NAL_PASSIV = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="38" viewBox="0 0 30 38" aria-hidden="true">
  <path d="M15 1C7.3 1 1 7.3 1 15C1 26 15 37 15 37S29 26 29 15C29 7.3 22.7 1 15 1Z" fill="#B8233A" stroke="#FFFFFF" stroke-width="2"/>
  <circle cx="15" cy="15" r="5.5" fill="#FFFFFF"/>
</svg>`;
const NAL_HUS = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 64 78" aria-hidden="true">
  <path d="M32 3C17.6 3 7 14.2 7 28C7 46.5 32 75 32 75S57 46.5 57 28C57 14.2 46.4 3 32 3Z" fill="#B8233A" stroke="#FFFFFF" stroke-width="3"/>
  <polygon points="16,32 32,18 48,32" fill="#FFFFFF"/>
  <rect x="20" y="32" width="24" height="17" rx="1.5" fill="#FFFFFF"/>
  <rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/>
</svg>`;
const NAL_UTHYRNING = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="38" viewBox="0 0 30 38" aria-hidden="true">
  <path d="M15 1C7.3 1 1 7.3 1 15C1 26 15 37 15 37S29 26 29 15C29 7.3 22.7 1 15 1Z" fill="#2563eb" stroke="#FFFFFF" stroke-width="2"/>
  <circle cx="15" cy="15" r="5.5" fill="#FFFFFF"/>
</svg>`;
const PRISLAPP_IKON = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor"/></svg>`;

// 7 000 000 → "7 mkr", 4 250 000 → "4,3 mkr", 850 000 → "850 tkr"
function kortPris(kr) {
  const n = Number(kr);
  if (!n) return "";
  if (n < 1000000) return `${Math.round(n / 1000)} tkr`;
  const m = n / 1000000;
  return `${(Math.round(m * 10) / 10).toLocaleString("sv-SE")} mkr`;
}

function createMarkerIcon(status, pris) {
  const nal = status === "sale" ? NAL_HUS : status === "rent" ? NAL_UTHYRNING : NAL_PASSIV;
  const [w, h] = status === "sale" ? [32, 40] : [30, 38];
  const lapp = pris
    ? `<span class="nal-prislapp">${PRISLAPP_IKON}${kortPris(pris)}</span>`
    : "";
  return L.divIcon({
    html: `<div class="nal" style="width:${w}px;height:${h}px;">${nal}${lapp}</div>`,
    className: "",
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    popupAnchor: [0, -h],
  });
}

function addClaimedMarkers() {
  if (!map) return;
  if (markerLayer) { markerLayer.remove(); markerLayer = null; }
  markerLayer = L.layerGroup();   // kopplas av applyZoomVisibility

  const state = loadState();
  const ownerId = state.ownerParcelId;
  // Godkända ägare i vyn, från servern. De påhittade demoägarna är borta.
  const allProps = [...AGARE_I_VY.values()].map(a => ({
    id: String(a.fid), lat: a.lat, lon: a.lon,
    status: a.hemstatus === "sale" ? "sale" : "passive",
    pris: a.onskepris || null,
    name: a.beteckning || "",
    likes: GILLANDE[a.fid]?.antal ?? "–",
    interested: "–",
  }));

  // Den egna fastigheten syns för en själv även medan ansökan granskas.
  if (ownerId) {
    const ownerName = state.parcelNames?.[ownerId] || ownerId;
    let lat = state.ownerLat;
    let lon = state.ownerLon;

    // Then try parcelsLayer centroid
    if ((!lat || !lon) && parcelsLayer) {
      try {
        const ownerNorm = ownerId.toUpperCase().replace(/[^A-ZÅÄÖ0-9]/g,'');
        parcelsLayer.eachLayer(layer => {
          if (lat && lon) return;
          if (!layer.feature) return;
          const fname = (layer.feature.properties?.fastighet || '').toUpperCase().replace(/[^A-ZÅÄÖ0-9]/g,'');
          const pid = getParcelId(layer.feature).toUpperCase().replace(/[^A-ZÅÄÖ0-9]/g,'');
          if (pid === ownerNorm || fname === ownerNorm || fname.startsWith(ownerNorm)) {
            const bounds = layer.getBounds?.();
            if (bounds?.isValid()) {
              const c = bounds.getCenter();
              lat = c.lat; lon = c.lng;
              const s = loadState(); s.ownerLat = lat; s.ownerLon = lon; saveState(s);
            }
          }
        });
      } catch(e) { console.warn(e); }
    }

    if (lat && lon && !allProps.find(p => p.id === ownerId)) {
      const vis = state.claimData?.visibility;
      allProps.push({
        id: ownerId, lat, lon,
        status: vis === 'sale' ? 'sale' : vis === 'rent' ? 'rent' : 'passive',
        // Ägaren ser sin egen prislapp bara om priset är satt som synligt.
        pris: MITT_AGARSKAP?.onskepris_synligt ? MITT_AGARSKAP.onskepris : null,
        name: ownerName,
        likes: GILLANDE[ownerId]?.antal || 0,
        interested: INTRESSE[ownerId]?.antal ?? "–",
      });
    }
  }

  allProps.forEach(prop => {
    const icon = createMarkerIcon(prop.status, prop.pris);
    // Hus med prislapp ligger överst, så att lappen inte döljs av grannens nål.
    const marker = L.marker([prop.lat, prop.lon], { icon, zIndexOffset: prop.pris ? 1100 : 1000 });

    const statusLabel = { passive: 'Ägare på ifound', sale: 'Till salu', rent: 'Uthyrning' }[prop.status] || 'Ägare på ifound';
    const statusColor = { passive: '#B8233A', sale: '#B8233A', rent: '#2563eb' }[prop.status] || '#B8233A';

    // Find matching PROP_DATA entry for image
    // Inga demobilder: en riktig fastighet får aldrig visas med någon annans hus.
    const imgSrc = null;

    marker.bindPopup(`
      <div style="font-family:var(--font-body);width:220px;overflow:hidden;">
        ${imgSrc ? `
          <div style="margin:-1px -1px 0;height:130px;overflow:hidden;border-radius:12px 12px 0 0;">
            <img src="${imgSrc}" style="width:100%;height:100%;object-fit:cover;display:block;" />
          </div>
        ` : `
          <div style="margin:-1px -1px 0;height:80px;background:linear-gradient(135deg,#1a2533,#2a1a08);border-radius:12px 12px 0 0;display:flex;align-items:center;justify-content:center;">
            <svg width="32" height="40" viewBox="0 0 64 78" fill="none"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A" opacity=".6"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".8"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".8"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A" opacity=".6"/></svg>
          </div>
        `}
        <div style="padding:12px 14px 14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:10px;font-weight:500;color:${statusColor};text-transform:uppercase;letter-spacing:.08em;background:${statusColor}18;padding:2px 7px;border-radius:999px;">${statusLabel}</span>
            ${prop.pris ? `<span style="font-size:12px;font-weight:500;color:var(--ink);">Önskepris ${kortPris(prop.pris)}</span>` : ''}
          </div>
          <div class="beteckning" style="font-size:12px;color:var(--ink);margin-bottom:2px;">${escapeHtmlBasic(prop.name)}</div>
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:10px;">${prop.id === ownerId
            ? (state.claimStatus === "verified" ? "Din fastighet" : "Din ansökan granskas")
            : "Ägaren finns på ifound"}</div>
          <button onclick="openHusSida('${String(prop.id).replace(/[^A-Za-z0-9-]/g, "")}', '${String(prop.name).replace(/['"\\<>]/g, "")}')" class="btn-primary" style="width:100%;margin-bottom:10px;padding:9px 12px;font-size:13px;">Besök husets sida</button>
          <div style="display:flex;gap:0;border-top:0.5px solid #F3F4F6;padding-top:10px;">
            <div style="flex:1;text-align:center;">
              <div style="font-size:17px;font-weight:500;color:var(--ink);line-height:1;">${prop.likes}</div>
              <div style="font-size:9px;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.06em;margin-top:2px;">Gillar</div>
            </div>
            <div style="width:0.5px;background:var(--surface-2);"></div>
            <div style="flex:1;text-align:center;">
              <div style="font-size:17px;font-weight:500;color:var(--ink);line-height:1;">${prop.interested}</div>
              <div style="font-size:9px;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.06em;margin-top:2px;">Intresserade</div>
            </div>
          </div>
        </div>
      </div>
    `, { maxWidth: 240, className: 'ifound-popup', offset: [0, -8] });

    markerLayer.addLayer(marker);
  });

  applyZoomVisibility();
}

// =========================
// FASTIGHETER PER KARTVY
//
// Ersätter den fasta helsingborg_centrum.geojson. Fastigheterna hämtas från
// fastigheter_bbox för det område man tittar på, när kartan stannat och
// zoom är minst PARCEL_MIN_ZOOM. Hämtade fastigheter läggs till de tidigare
// — lagret ersätts aldrig, så det man nyss tittade på finns kvar.
//
// Cachen minns vilka OMRÅDEN som hämtats i sin helhet, inte avrundade nycklar.
// En vy hämtas inte igen om de hämtade områdena tillsammans täcker den. Ett
// avkortat svar (maxrows nått) räknas aldrig som täckt.
//
// Ingenting sparas i localStorage. Svaret tar en tiondels sekund, och
// localStorage delas med användarens gillanden och bilder — fylls den av
// kartdata är det de som inte går att spara.
// =========================
const API_BASE_URL = "https://db.ifound.se";
// Publishable-nyckeln är byggd för att ligga i klientkod. Secret-nyckeln
// går förbi all radnivåsäkerhet och får aldrig hamna här.
const API_KEY = "sb_publishable_yzCbkrIjzgBYo3smNXcABe_cJh27XCn";

// --- Gillanden: delad data via egen server -------------------------------
// Gillandet kräver inget konto. Det hänger därför på en identitet som
// sparas i webbläsaren. Skapar användaren konto senare kan enhetens
// gillanden flyttas över till kontot.
const LS_DEVICE = "prop_device_v1";

function enhetsId() {
  try {
    let v = localStorage.getItem(LS_DEVICE);
    if (!v) {
      v = (crypto?.randomUUID ? crypto.randomUUID()
           : "d-" + Math.random().toString(16).slice(2) + Date.now().toString(16));
      localStorage.setItem(LS_DEVICE, v);
    }
    return v;
  } catch {
    // Blockerad localStorage: identiteten lever bara denna sidvisning.
    return "d-flyktig-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
  }
}

// pid -> { antal, jag }. Serverns svar, inte localStorage.
const GILLANDE = Object.create(null);
const _gillandeHamtat = new Set();

async function hamtaGillanden(ids) {
  const want = (ids || []).filter(Boolean);
  if (!want.length) return;
  try {
    const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/gillande_for`, {
      method: "POST",
      headers: await rpcHeaders(),
      body: JSON.stringify({ ids: want, vem: enhetsId() })
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const rows = await r.json();
    // Fastigheter utan gillanden kommer inte tillbaka — nollställ dem här,
    // annars försöker panelen hämta om dem i all evighet.
    for (const id of want) if (!GILLANDE[id]) GILLANDE[id] = { antal: 0, jag: false };
    for (const row of rows || []) GILLANDE[row.fid] = { antal: row.antal || 0, jag: !!row.jag };
  } catch (e) {
    console.warn("Kunde inte hämta gillanden:", e.message);
    for (const id of want) _gillandeHamtat.delete(id);
  }
}

// --- Intressen: samma mönster som gillanden ------------------------------
// INTRESSE[fid] = { antal, jag }. Kräver inget konto; meddelanden gör det.
const INTRESSE = Object.create(null);
const _intresseHamtat = new Set();

async function hamtaIntressen(ids) {
  const want = (ids || []).filter(Boolean);
  if (!want.length) return;
  try {
    const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/intresse_for`, {
      method: "POST", headers: await rpcHeaders(),
      body: JSON.stringify({ ids: want, vem: enhetsId() }),
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const rows = await r.json();
    for (const id of want) if (!INTRESSE[id]) INTRESSE[id] = { antal: 0, jag: false };
    for (const row of rows || []) INTRESSE[row.fid] = { antal: row.antal || 0, jag: !!row.jag };
  } catch (e) {
    console.warn("Kunde inte hämta intressen:", e.message);
    for (const id of want) _intresseHamtat.delete(id);
  }
}

async function skickaIntresse(pid, pa) {
  const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/visa_intresse`, {
    method: "POST", headers: await rpcHeaders(),
    body: JSON.stringify({ fid: pid, vem: enhetsId(), pa: !!pa }),
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const antal = await r.json();
  INTRESSE[pid] = { antal, jag: !!pa };
  _intresseHamtat.add(pid);
  const s = loadState();
  s.myInterests = s.myInterests || {};
  if (pa) s.myInterests[pid] = true; else delete s.myInterests[pid];
  delete s.interests;                      // gamla lokala antal läses inte längre
  saveState(s);
  MINA_GILLANDEN = null; _minaGillandenGen++;   // Sparade objekt hämtas om
  return antal;
}

// --- Samtal: meddelanden mellan intressent och ägare ---------------------
// MINA_SAMTAL: null = inte hämtat, annars serverns lista (båda rollerna).
let MINA_SAMTAL = null;
let _samtalPagar = null;
function hamtaMinaSamtal() {
  if (!KONTO) { MINA_SAMTAL = []; return Promise.resolve(); }
  if (_samtalPagar) return _samtalPagar;
  _samtalPagar = (async () => {
    try {
      const { data, error } = await sbKlient().rpc("mina_samtal");
      if (error) throw error;
      MINA_SAMTAL = Array.isArray(data) ? data : [];
    } catch (e) {
      console.warn("Kunde inte hämta meddelanden:", e?.message);
    } finally {
      _samtalPagar = null;
    }
  })();
  return _samtalPagar;
}
function olastaTotalt() {
  return (MINA_SAMTAL || []).reduce((a, x) => a + (x.olasta || 0), 0);
}

async function skickaGillande(pid, pa) {
  const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/gilla`, {
    method: "POST",
    headers: await rpcHeaders(),
    body: JSON.stringify({ fid: pid, vem: enhetsId(), pa: !!pa })
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return await r.json();
}

// --- Ägare på ifound: det som syns för alla besökare -----------------------
// Servern lämnar aldrig ut namn. "Till salu" och önskepris kommer bara när
// ägarens dokument är kontrollerat och ingen anmälan är öppen.
// AGARE[fid]: undefined = inte hämtat, null = ingen ägare, annars
// { hemstatus, onskepris, niva }.
const AGARE = Object.create(null);
const _agareHamtat = new Set();

// Returnerar true om svaret kom (även "ingen ägare").
async function hamtaAgare(ids) {
  const want = (ids || []).filter(Boolean);
  if (!want.length) return false;
  try {
    const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/offentliga_agare`, {
      method: "POST", headers: await rpcHeaders(), body: JSON.stringify({ ids: want }),
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const rows = await r.json();
    for (const id of want) AGARE[id] = null;
    for (const row of rows || []) AGARE[row.fid] = { hemstatus: row.hemstatus, onskepris: row.onskepris, niva: row.niva };
    return true;
  } catch (e) {
    console.warn("Kunde inte hämta ägare:", e.message);
    for (const id of want) _agareHamtat.delete(id);
    return false;
  }
}

// Ägare i kartvyn, för markörerna. fid → { fid, beteckning, lat, lon, hemstatus }.
let AGARE_I_VY = new Map();
let _agareVyTimer = null;
function schemalaggAgareIVy() {
  clearTimeout(_agareVyTimer);
  _agareVyTimer = setTimeout(hamtaAgareIVy, 350);
}
async function hamtaAgareIVy() {
  if (!map) return;
  try {
    const b = map.getBounds().pad(0.2);
    const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/agare_bbox`, {
      method: "POST", headers: await rpcHeaders(),
      body: JSON.stringify({ minlon: b.getWest(), minlat: b.getSouth(), maxlon: b.getEast(), maxlat: b.getNorth() }),
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const rows = await r.json();
    AGARE_I_VY = new Map((rows || []).map(x => [String(x.fid), x]));
    addClaimedMarkers();
  } catch (e) {
    console.warn("Kunde inte hämta ägare i vyn:", e.message);   // markörerna står kvar som de var
  }
}

// "Det här är mitt hus". Kräver konto; döljer pris och status direkt.
async function anmalAgarskap(pid, name) {
  if (!KONTO) {
    openAuthModal("reg");
    toast("Skapa ett konto eller logga in för att anmäla.");
    return;
  }
  const text = prompt(`Anmäl ägarskapet av ${name}.\n\nÄger du fastigheten, eller ser något fel ut? Skriv gärna några ord. Vi granskar anmälan och hör av oss. Pris och status döljs medan vi tittar på det.`, "");
  if (text === null) return;
  const { error } = await sbKlient().rpc("anmal_agarskap", { vald_fid: pid, text_in: text });
  if (error) {
    toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : "Kunde inte skicka anmälan just nu.");
    return;
  }
  toast("Tack. Vi granskar anmälan. Pris och status är dolda tills dess.");
  delete AGARE[pid]; _agareHamtat.delete(pid);
  BOSTAD[pid] = null;   // profilen döljs också medan anmälan är öppen
  if (window._currentPanelFeature) renderParcelPanel(window._currentPanelFeature);
  schemalaggAgareIVy();
}

// --- Mina gillanden: vilka fastigheter den här enheten gillat ------------
// Serverns svar på frågan som gillande_for inte kan svara på. Raderna bär
// beteckning och punkt ur lm.fastighet_punkt, så att Sparade objekt fungerar
// på en annan enhet än den där gillandet gjordes.
//
// null = inte hämtat (eller inaktuellt efter ett nytt gillande).
// Array = serverns svar, nyaste först: { fid, beteckning, lat, lon, antal, skapad }.
let MINA_GILLANDEN = null;
let _minaGillandenPagar = null;
// Räknas upp vid varje gillande. Ett svar som startade före klicket kan
// sakna det nya gillandet och får då inte skriva över något.
let _minaGillandenGen = 0;

function hamtaMinaGillanden() {
  if (_minaGillandenPagar) return _minaGillandenPagar;   // ett anrop åt gången
  const gen = _minaGillandenGen;
  _minaGillandenPagar = (async () => {
    try {
      const h = await rpcHeaders();
      const [r, ri] = await Promise.all([
        fetch(`${API_BASE_URL}/rest/v1/rpc/mina_gillanden`, { method: "POST", headers: h, body: JSON.stringify({ vem: enhetsId() }) }),
        fetch(`${API_BASE_URL}/rest/v1/rpc/mina_intressen`, { method: "POST", headers: h, body: JSON.stringify({ vem: enhetsId() }) }).catch(() => null),
      ]);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const rows = await r.json();
      let intRows = null;
      try { if (ri && ri.ok) intRows = await ri.json(); } catch {}
      if (!Array.isArray(rows)) throw new Error("oväntat svar");
      if (gen !== _minaGillandenGen) return;   // inaktuellt svar: rör ingenting

      // Namn och punkt sparas lokalt, så att panelen och kartfokus fungerar
      // för hus som gillats på en annan enhet. En enda skrivning för hela listan.
      const s = loadState();
      s.parcelNames = s.parcelNames || {};
      s.parcelMeta = s.parcelMeta || {};
      // Serverns lista ersätter den lokala helt. Skräp som demo-id:n från
      // feeden ("3") och gillanden borttagna på en annan enhet försvinner.
      s.myLikes = {};
      // Den gamla lokala gillar-siffran läses inte längre av någon vy som
      // räknas. Den tas bort så att inga påhittade tal ligger kvar.
      delete s.likes;
      for (const row of rows) {
        const fid = String(row.fid);
        s.myLikes[fid] = true;
        GILLANDE[fid] = { antal: row.antal || 0, jag: true };
        _gillandeHamtat.add(fid);
        if (row.beteckning) {
          s.parcelNames[fid] = row.beteckning;
          rememberParcelLabel(fid, row.beteckning);
        }
        if (row.lat != null && row.lon != null) {
          const prev = s.parcelMeta[fid] || {};
          s.parcelMeta[fid] = { area: prev.area ?? null, lat: row.lat, lon: row.lon };
        }
      }
      // Intressen: servern är källan, som för gillanden. Misslyckas den
      // hämtningen ligger den lokala listan kvar som den var.
      if (Array.isArray(intRows)) {
        s.myInterests = {};
        for (const row of intRows) {
          const fid = String(row.fid);
          s.myInterests[fid] = true;
          if (row.beteckning) { s.parcelNames[fid] = row.beteckning; rememberParcelLabel(fid, row.beteckning); }
          if (row.lat != null && row.lon != null && !s.parcelMeta[fid]) s.parcelMeta[fid] = { area: null, lat: row.lat, lon: row.lon };
        }
      }
      saveState(s);

      MINA_GILLANDEN = rows;
    } catch (e) {
      // MINA_GILLANDEN lämnas orörd. Den som ritar om efter hämtningen
      // kontrollerar den — misslyckad hämtning ger ingen omritning, ingen loop.
      console.warn("Kunde inte hämta mina gillanden:", e.message);
    } finally {
      _minaGillandenPagar = null;
    }
  })();
  return _minaGillandenPagar;
}

// Fastighets-id:n som hör hemma i Sparade objekt. Gillanden från servern när
// de finns, annars den lokala listan. Intressen och följningar ligger kvar
// lokalt tills inloggningen finns — de flyttar med anspråken.
function sparadeObjektIds(state) {
  const st = state || loadState();
  const liked = MINA_GILLANDEN
    ? MINA_GILLANDEN.map(r => String(r.fid))
    : Object.keys(st.myLikes || {});
  return {
    liked: new Set(liked),
    // Följningar (myFollows) räknas inte längre: knappen är dold sedan 25 okt
    // och gamla följningar gick inte att ta bort från listan.
    all: [...new Set([...liked, ...Object.keys(st.myInterests || {})])],
  };
}

// --- Bevakade områden ------------------------------------------------------
// Den som söker ritar ett område och ser vad som händer där: de mest gillade
// husen och nya gillanden från andra sedan förra besöket. Sparas på servern
// mot samma enhetsidentitet som gillandena. E-postnotis kommer med riktig
// inloggning — då flyttas områdena till kontot.
//
// null = inte hämtat (eller inaktuellt). Array = serverns svar:
// { id, namn, geojson, skapad, senast_sedd, fastigheter, gillanden, nya, topp[] }
let MINA_BEVAKNINGAR = null;
let _bevakningarPagar = null;
let _bevakningLager = null;        // områdena utritade på kartan
let _bevakningRitning = null;      // { handler, lager } medan man ritar
const BEVAKNING_MAX_KVM = 25000000; // samma gräns som servern, 25 km²

async function bevakningRpc(namn, body) {
  const r = await fetch(`${API_BASE_URL}/rest/v1/rpc/${namn}`, {
    method: "POST",
    headers: await rpcHeaders(),
    body: JSON.stringify(body)
  });
  if (!r.ok) {
    // Serverns egna felmeddelanden ("Området är för stort …") är skrivna för
    // användaren. Allt annat blir ett allmänt fel.
    let msg = "";
    try { msg = (await r.json())?.message || ""; } catch {}
    const e = new Error(msg || ("HTTP " + r.status));
    e.anvandarText = /[åäöÅÄÖ]|\.$/.test(msg) ? msg : null;
    throw e;
  }
  return await r.json();
}

function hamtaBevakningar() {
  if (_bevakningarPagar) return _bevakningarPagar;
  _bevakningarPagar = (async () => {
    try {
      const rows = await bevakningRpc("mina_bevakningar", { vem: enhetsId() });
      if (!Array.isArray(rows)) throw new Error("oväntat svar");
      MINA_BEVAKNINGAR = rows;
      // Kopia för checklistan, som läses synkront. Servern är källan.
      saveProfile({ watchedAreas: rows.map(r => r.id) });
    } catch (e) {
      console.warn("Kunde inte hämta bevakade områden:", e.message);
    } finally {
      _bevakningarPagar = null;
    }
  })();
  return _bevakningarPagar;
}

// =========================
// VAR GÅR DET ATT BYGGA? (24 nov 2026)
// =========================
// Man ritar ett område och servern (byggbar_omrade, ~/lm/byggbar.sql)
// svarar med tomter där en avstyckning eller ett nytt hus är möjligt
// enligt praxis: trolig / kanske / svart, med motivering. Ingen bedömning
// från kommunen — det ska alltid framgå. Resultatet ligger kvar på kartan
// tills man rensar eller ritar nytt, även när kartan byggs om.
// Leaflet.draw:s hjälptexter vid markören är på engelska — gör dem svenska (gäller all ritning).
try {
  const d = L.drawLocal?.draw?.handlers;
  if (d) {
    d.rectangle.tooltip.start = "Klicka och dra över området.";
    d.simpleshape.tooltip.end = "Släpp för att avsluta.";
    d.polygon.tooltip.start = "Tryck för att börja rita.";
    d.polygon.tooltip.cont = "Tryck för nästa hörn.";
    d.polygon.tooltip.end = "Tryck på första punkten för att avsluta.";
  }
} catch {}
const BYGGBAR_MAX_KVM = 5000000;   // samma gräns som servern, 5 km²
let _byggRitning = null;           // { handler, lager } medan man ritar
let _byggResultat = null;          // { rader, geom } senaste svaret
let _byggLager = null;             // markeringarna på kartan
const BYGG_FARG = { fardig: "#1F8A4C", trolig: "#2B6CB0", kanske: "#D9A21B", svart: "#8C8C8C" };
const BYGG_ORD  = { fardig: "Färdig tomt", trolig: "Trolig", kanske: "Kanske", svart: "Svårt" };
const BYGG_KALLOR = "Källor: Lantmäteriet, Naturvårdsverket, Länsstyrelsen Skåne (CC BY 4.0), © OpenStreetMap.";
const BYGG_FORBEHALL = "Möjligt enligt praxis — ingen bedömning från kommunen. Detaljplanen avgör. Fråga kommunen om förhandsbesked innan du gör något.";

function openByggbar() {
  window._pendingArea = { mode: "byggbar" };
  currentView = "map";
  render();
}

function stopByggRitning() {
  if (_byggRitning) {
    try { _byggRitning.handler?.disable(); } catch {}
    try { _byggRitning.lager?.remove(); } catch {}
    map?.off(L.Draw.Event.CREATED, onByggDrawCreated);
    _byggRitning = null;
  }
  if (activeDrawFeature?._bygg) activeDrawFeature = null;
}

function rensaByggbar() {
  stopByggRitning();
  _byggResultat = null;
  if (_byggLager) { try { _byggLager.remove(); } catch {} _byggLager = null; }
}

const _byggStil = { color: "#1F8A4C", weight: 3, fillColor: "#1F8A4C", fillOpacity: 0.08, dashArray: "6 6" };

function startByggbar(nytt = false) {
  if (!map) return;
  if (_byggResultat && !nytt) { visaByggLista(); return; }
  stopDraw();
  stopDrawWatch();
  rensaByggbar();
  activeDrawFeature = { _bygg: true };
  _byggRitning = { handler: null, lager: L.featureGroup().addTo(map) };
  map.on(L.Draw.Event.CREATED, onByggDrawCreated);

  const starta = (fritt) => {
    try { _byggRitning?.handler?.disable(); } catch {}
    const h = fritt
      ? new L.Draw.Polygon(map, { allowIntersection: false, showArea: false, shapeOptions: _byggStil })
      : new L.Draw.Rectangle(map, { shapeOptions: _byggStil });
    h.enable();
    if (_byggRitning) _byggRitning.handler = h;
    openPanel(ritlistHtml("bygg",
      fritt ? "Tryck ut hörnen. Avsluta på första punkten. Vi letar tomter i området (högst 5 km²)."
            : (window.matchMedia?.("(pointer: coarse)").matches ? "Tryck" : "Klicka") + " och dra över området där du vill hitta en tomt. Vi föreslår platser där det kan gå att bygga (högst 5 km², ungefär en stadsdel).",
      fritt ? "Dra en rektangel i stället" : "Rita en egen form i stället"), "panel-mini");
    document.getElementById("byggAvbryt").onclick = () => { rensaByggbar(); closePanel(); };
    document.getElementById("byggByt").onclick = () => starta(!fritt);
  };
  starta(false);
}

async function onByggDrawCreated(e) {
  if (!_byggRitning) return;
  window._lastDrawCreatedAt = Date.now();
  const layer = e.layer;
  let geom = null;
  try { geom = layer.toGeoJSON().geometry; } catch {}
  let kvm = null;
  try {
    const ll = layer.getLatLngs();
    const ring = Array.isArray(ll[0]) ? ll[0] : ll;
    if (L.GeometryUtil && ring.length >= 3) kvm = L.GeometryUtil.geodesicArea(ring);
  } catch {}
  stopByggRitning();
  if (!geom) { toast("Kunde inte läsa formen. Rita om."); startByggbar(true); return; }
  if (kvm != null && kvm > BYGGBAR_MAX_KVM) {
    openPanel(`
      <button class="panel-close" onclick="closePanel()" aria-label="Stäng">✕</button>
      <div class="panel-eyebrow">Var kan jag bygga?</div>
      <div class="panel-name" style="font-size:15px;">Området är för stort</div>
      <div style="margin:12px 0;font-size:13px;color:var(--ink-soft);line-height:1.6;">Högst 5 km² går att undersöka på en gång. Zooma in och rita ett mindre område.</div>
      <button class="btn-primary" style="width:100%;justify-content:center;" onclick="startByggbar(true)">Rita igen</button>`);
    return;
  }
  openPanel(`
    <div class="panel-eyebrow">Var kan jag bygga?</div>
    <div style="padding:28px 0;text-align:center;font-size:13px;color:var(--ink-muted);"><i class="ti ti-loader-2 bygg-snurr" aria-hidden="true"></i> Letar efter tomter …</div>`);
  let rader;
  try {
    rader = await bevakningRpc("byggbar_omrade", { omrade: geom });
  } catch (err) {
    console.warn("byggbar_omrade:", err.message);
    openPanel(`
      <button class="panel-close" onclick="closePanel()" aria-label="Stäng">✕</button>
      <div class="panel-eyebrow">Var kan jag bygga?</div>
      <div style="margin:12px 0;font-size:13px;color:var(--ink-soft);line-height:1.6;">${escapeHtmlBasic(err.anvandarText || "Det gick inte att undersöka området just nu. Försök igen om en stund.")}</div>
      <button class="btn-primary" style="width:100%;justify-content:center;" onclick="startByggbar(true)">Rita igen</button>`);
    return;
  }
  _byggResultat = { rader: Array.isArray(rader) ? rader : [], geom };
  visaByggLista();
  ritaByggbar(true);
}

function ritaByggbar(zooma = false) {
  if (!map || !_byggResultat) return;
  if (_byggLager) { try { _byggLager.remove(); } catch {} }
  _byggLager = L.featureGroup().addTo(map);
  try { L.geoJSON(_byggResultat.geom, { style: { ..._byggStil, fillOpacity: 0.04 }, interactive: false }).addTo(_byggLager); } catch {}
  // Svårt först, så att trolig hamnar överst.
  const ordning = { svart: 0, kanske: 1, trolig: 2, fardig: 3 };
  [..._byggResultat.rader].sort((a, b) => ordning[a.betyg] - ordning[b.betyg]).forEach(r => {
    if (r.lat == null || r.lon == null) return;
    const m = L.circleMarker([r.lat, r.lon], {
      radius: (r.betyg === "trolig" || r.betyg === "fardig") ? 10 : 8, color: "#fff", weight: 2.5,
      fillColor: BYGG_FARG[r.betyg] || "#888", fillOpacity: 1,
    }).addTo(_byggLager);
    m.on("click", ev => { L.DomEvent.stopPropagation(ev); visaByggTomt(r.fastighet_id); });
  });
  if (zooma) {
    try {
      const b = L.geoJSON(_byggResultat.geom).getBounds();
      if (b.isValid()) map.fitBounds(b, { paddingTopLeft: [20, 20], paddingBottomRight: [20, 20 + byggPanelHojd()] });
    } catch {}
  }
}

// Hur mycket av kartan panelen täcker underifrån (bara på mobil, där den är ett blad).
function byggPanelHojd() {
  if (window.innerWidth > 620) return 0;
  const p = document.getElementById("panel");
  return p && !p.classList.contains("hidden") ? p.offsetHeight : 0;
}

function byggChip(betyg) {
  return `<span class="bygg-chip" style="background:${BYGG_FARG[betyg]}">${BYGG_ORD[betyg] || betyg}</span>`;
}

function visaByggLista() {
  if (!_byggResultat) return;
  const rader = _byggResultat.rader;
  const antal = b => rader.filter(r => r.betyg === b).length;
  const rad = r => `
    <button class="bygg-rad" onclick="visaByggTomt('${String(r.fastighet_id).replace(/'/g, "")}')">
      <span class="bygg-prick" style="background:${BYGG_FARG[r.betyg]}"></span>
      <span style="flex:1;min-width:0;text-align:left;">
        <span class="beteckning" style="display:block;">${escapeHtmlBasic(r.beteckning || "")}</span>
        <span style="font-size:12px;color:var(--ink-muted);">${(r.area || 0).toLocaleString("sv-SE")} m² · ${BYGG_ORD[r.betyg]}</span>
      </span>
      <i class="ti ti-chevron-right" style="color:var(--ink-muted);"></i>
    </button>`;
  openPanel(`
    <button class="panel-close" onclick="closePanel()" aria-label="Stäng">✕</button>
    <div class="panel-eyebrow">Var kan jag bygga?</div>
    <div class="panel-name" style="font-size:16px;">${rader.length ? `${rader.length} ${rader.length === 1 ? "tomt" : "tomter"} att titta närmare på` : "Inga tomter hittades"}</div>
    ${rader.length ? `
      <div class="bygg-summa">
        ${antal("fardig") ? `<span>${byggChip("fardig")} ${antal("fardig")}</span>` : ""}
        <span>${byggChip("trolig")} ${antal("trolig")}</span>
        <span>${byggChip("kanske")} ${antal("kanske")}</span>
        <span>${byggChip("svart")} ${antal("svart")}</span>
      </div>` : `
      <div style="margin:10px 0;font-size:13px;color:var(--ink-soft);line-height:1.6;">Inga tomter i området är stora nog för ett hus till. Prova ett annat område — gärna villakvarter med stora trädgårdar.</div>`}
    <div class="bygg-forbehall">${BYGG_FORBEHALL}</div>
    <div class="bygg-lista">${rader.map(rad).join("")}</div>
    <div style="display:flex;gap:8px;margin-top:12px;">
      <button class="panel-btn" style="flex:1;" onclick="startByggbar(true)"><i class="ti ti-pencil"></i> Rita nytt område</button>
      <button class="panel-btn" style="flex:1;" onclick="rensaByggbar();closePanel();"><i class="ti ti-eraser"></i> Rensa</button>
    </div>
    <div style="font-size:10.5px;color:var(--ink-muted);margin-top:10px;line-height:1.5;">${BYGG_KALLOR}</div>
  `, "panel-bygg");
}

function visaByggTomt(fid) {
  const r = _byggResultat?.rader.find(x => String(x.fastighet_id) === String(fid));
  if (!r) return;
  try { map.setView([r.lat, r.lon], Math.max(map.getZoom(), 17), { animate: false }); } catch {}
  const skal = (r.skal || []).map(t => `<li>${escapeHtmlBasic(t)}</li>`).join("");
  openPanel(`
    <button class="panel-close" onclick="closePanel()" aria-label="Stäng">✕</button>
    <button class="bygg-tillbaka" onclick="visaByggLista()"><i class="ti ti-arrow-left" aria-hidden="true"></i> Alla tomter i området</button>
    <div class="panel-eyebrow">Var kan jag bygga?</div>
    <div class="panel-name beteckning" style="font-size:20px;">${escapeHtmlBasic(r.beteckning || "")}</div>
    <div style="margin:8px 0 12px;">${byggChip(r.betyg)}</div>
    <ul class="bygg-skal">${skal}</ul>
    <div class="bygg-forbehall">${BYGG_FORBEHALL}</div>
    ${r.betyg !== "svart" ? `
    <button class="btn-primary" style="width:100%;justify-content:center;margin-top:12px;" onclick="fragaOmTomt('${String(r.fastighet_id).replace(/'/g, "")}')">
      <i class="ti ti-message-circle"></i> ${r.betyg === "fardig" ? "Fråga ägaren om tomten" : "Fråga ägaren om avstyckning"}
    </button>` : ""}
    <button class="panel-btn" style="width:100%;justify-content:center;margin-top:8px;" onclick="oppnaByggTomt('${String(r.fastighet_id).replace(/'/g, "")}')">
      <i class="ti ti-home"></i> Öppna tomten
    </button>
  `, "panel-bygg");
  // Mobil: panelen täcker kartans nedre del — lyft tomten ovanför den.
  try { const h = byggPanelHojd(); if (h) map.panBy([0, h / 2], { animate: false }); } catch {}
}

// "Fråga ägaren": vanlig intresseruta med ett förifyllt meddelande som går
// att ändra. När den skickas sparas ett bygglead (spara_bygglead, ~/lm/bygglead.sql).
const BYGG_MEDDELANDE = {
  fardig: "Hej! Jag letar efter en tomt att bygga på och undrar om du skulle kunna tänka dig att sälja tomten. Hör gärna av dig!",
  avstyckning: "Hej! Jag letar efter en tomt att bygga på. Skulle du kunna tänka dig att stycka av en del av din tomt och sälja den? Hör gärna av dig!",
};
function fragaOmTomt(fid) {
  const r = _byggResultat?.rader.find(x => String(x.fastighet_id) === String(fid));
  if (!r) return;
  if (!loadSession()?.email) {
    openAuthModal("reg", "Skapa ett gratis konto så kan du fråga ägaren om tomten, och ägaren kan svara dig.");
    return;
  }
  const s = loadState();
  s.parcelMeta = s.parcelMeta || {};
  s.parcelMeta[fid] = { area: s.parcelMeta[fid]?.area ?? r.area ?? null, lat: r.lat, lon: r.lon };
  saveState(s);
  const feature = { properties: { fastighet_id: fid, fastighet: r.beteckning }, _pid: fid };
  openInterestModal(feature, fid, r.beteckning, {
    rubrik: r.betyg === "fardig" ? "Fråga om tomten" : "Fråga om avstyckning",
    meddelande: r.betyg === "fardig" ? BYGG_MEDDELANDE.fardig : BYGG_MEDDELANDE.avstyckning,
    vidSkick: msg => {
      bevakningRpc("spara_bygglead", { fid, bet: r.beteckning || "", betyg_in: r.betyg, med_meddelande_in: !!msg })
        .catch(e => console.warn("spara_bygglead:", e.message));
    },
  });
}

// Öppna den vanliga panelen för tomten. Läget är känt, så ingen sökning behövs.
function oppnaByggTomt(fid) {
  const r = _byggResultat?.rader.find(x => String(x.fastighet_id) === String(fid));
  if (!r) return;
  const s = loadState();
  s.parcelMeta = s.parcelMeta || {};
  s.parcelMeta[fid] = { area: s.parcelMeta[fid]?.area ?? r.area ?? null, lat: r.lat, lon: r.lon };
  saveState(s);
  openParcelById(fid, r.beteckning, "map");
}

// Från Min sida eller checklistan: öppna kartan i ritläge.
function openWatchDraw() {
  window._pendingArea = { mode: "draw" };
  window._focusOrigin = "dashboard";
  currentView = "map";
  render();
}

// Från Min sida: visa ett område på kartan och markera det som sett.
function openWatchedArea(id) {
  window._pendingArea = { mode: "show", id };
  window._focusOrigin = "dashboard";
  currentView = "map";
  render();
  bevakningRpc("bevakning_sedd", { vem: enhetsId(), bid: id })
    .then(() => { MINA_BEVAKNINGAR = null; })
    .catch(e => console.warn("bevakning_sedd:", e.message));
}

async function removeWatchedArea(id, namn) {
  if (!confirm(`Sluta bevaka ${namn || "området"}?`)) return;
  try {
    await bevakningRpc("ta_bort_bevakning", { vem: enhetsId(), bid: id });
  } catch (e) {
    toast(e.anvandarText || "Kunde inte ta bort området just nu. Försök igen.");
    return;
  }
  MINA_BEVAKNINGAR = (MINA_BEVAKNINGAR || []).filter(b => b.id !== id);
  saveProfile({ watchedAreas: MINA_BEVAKNINGAR.map(b => b.id) });
  toast("Området bevakas inte längre.");
  if (currentView === "dashboard") render();
}

// Anropas när kartvyn är på plats: rita ut områdena och gör det
// Min sida bad om (rita nytt, eller visa ett befintligt).
function consumePendingArea() {
  if (!map) return;
  const pending = window._pendingArea;
  window._pendingArea = null;

  // Kartan byggs om vid varje kartbyte. Lämnade man kartan mitt i en
  // ritning hör den till den gamla kartan — släpp den, annars ligger
  // spärren för fastighetsklick kvar.
  _bevakningRitning = null;
  if (activeDrawFeature?._bevakning) activeDrawFeature = null;

  const efter = () => {
    drawWatchedAreas();
    if (pending?.mode === "show") {
      const b = (MINA_BEVAKNINGAR || []).find(x => x.id === pending.id);
      if (!b) { toast("Hittar inte området."); return; }
      try {
        const bounds = L.geoJSON(JSON.parse(b.geojson)).getBounds();
        if (bounds.isValid()) map.fitBounds(bounds, { padding: [30, 30] });
      } catch {}
    }
  };

  if (pending?.mode === "draw") startDrawWatch();
  if (pending?.mode === "byggbar") startByggbar(true);
  else if (_byggResultat) ritaByggbar();

  if (MINA_BEVAKNINGAR) efter();
  else hamtaBevakningar().then(() => {
    if (!MINA_BEVAKNINGAR || currentView !== "map") return;   // misslyckad hämtning: ingen omritning
    efter();
  });
}

function drawWatchedAreas() {
  if (!map) return;
  if (_bevakningLager) { try { _bevakningLager.remove(); } catch {} _bevakningLager = null; }
  if (!MINA_BEVAKNINGAR?.length) return;
  // Egen ruta ovanför fastighetsgränserna (450) men under namnen (460).
  // Släpper igenom alla klick.
  if (!map.getPane("bevakningPane")) {
    map.createPane("bevakningPane");
    const bp = map.getPane("bevakningPane");
    bp.style.zIndex = 455;
    bp.style.pointerEvents = "none";
  }
  // Honung syns både mot kartan och mot flygfotot, där grönt försvann i
  // trädgårdarna. En mörk kant under linjen ger kontrast mot ljusa tak.
  _bevakningLager = L.layerGroup();
  for (const b of MINA_BEVAKNINGAR) {
    try {
      const geo = JSON.parse(b.geojson);
      // Skarp kontur: heldragen linje, full täckning, raka hörn. Den mörka
      // kanten är smal och tät så att den ramar in i stället för att skugga.
      L.geoJSON(geo, { pane: "bevakningPane", interactive: false,
        style: { color: "#2F363B", weight: 9, opacity: 1, lineJoin: "miter", fill: false } }).addTo(_bevakningLager);
      // Fyllningen är ett mönster av sneda streck (se bevakningMonster).
      L.geoJSON(geo, { pane: "bevakningPane", interactive: false,
        style: { color: "#D99A3E", weight: 5, opacity: 1, lineJoin: "miter",
                 fillColor: "url(#bevakningHatch)", fillOpacity: 1 } }).addTo(_bevakningLager);
    } catch {}
  }
  _bevakningLager.addTo(map);
  bevakningMonster();
}

// Snedstreckat mönster för områdenas fyllning. Leaflet ritar varje ruta i
// en egen <svg>; mönstret måste ligga i just den. Kartan byggs om vid varje
// vybyte, så det läggs in på nytt varje gång områdena ritas.
function bevakningMonster() {
  const svg = map?.getPane("bevakningPane")?.querySelector("svg");
  if (!svg || svg.querySelector("#bevakningHatch")) return;
  const NS = "http://www.w3.org/2000/svg";
  const defs = document.createElementNS(NS, "defs");
  const pat = document.createElementNS(NS, "pattern");
  pat.setAttribute("id", "bevakningHatch");
  pat.setAttribute("patternUnits", "userSpaceOnUse");
  pat.setAttribute("width", "10");
  pat.setAttribute("height", "10");
  pat.setAttribute("patternTransform", "rotate(45)");
  // Svag ton över hela ytan, och ett tydligare streck var tionde pixel.
  const bg = document.createElementNS(NS, "rect");
  bg.setAttribute("width", "10"); bg.setAttribute("height", "10");
  bg.setAttribute("fill", "#D99A3E"); bg.setAttribute("fill-opacity", "0.08");
  const streck = document.createElementNS(NS, "rect");
  streck.setAttribute("width", "2.5"); streck.setAttribute("height", "10");
  streck.setAttribute("fill", "#D99A3E"); streck.setAttribute("fill-opacity", "0.55");
  pat.appendChild(bg); pat.appendChild(streck);
  defs.appendChild(pat);
  svg.insertBefore(defs, svg.firstChild);
}

function stopDrawWatch() {
  if (_bevakningRitning) {
    try { _bevakningRitning.handler?.disable(); } catch {}
    try { _bevakningRitning.lager?.remove(); } catch {}
    map?.off(L.Draw.Event.CREATED, onWatchDrawCreated);
    _bevakningRitning = null;
  }
  // Spärren som hindrar fastighetsklick under ritning.
  if (activeDrawFeature?._bevakning) activeDrawFeature = null;
}

const _bevakningStil = { color: "#D99A3E", weight: 4, fillColor: "#D99A3E", fillOpacity: 0.18 };

function startDrawWatch() {
  if (!map) return;
  stopDraw();          // en pågående avstyckningsritning avbryts
  stopDrawWatch();
  // activeDrawFeature spärrar fastighetsklick medan man ritar.
  activeDrawFeature = { _bevakning: true };
  _bevakningRitning = { handler: null, lager: L.featureGroup().addTo(map) };
  map.on(L.Draw.Event.CREATED, onWatchDrawCreated);

  // Ritningen startar direkt som rektangel (30 nov 2026). Förut fick man
  // först välja sätt i en panel, och det var oklart att det krävdes två klick.
  const starta = (fritt) => {
    try { _bevakningRitning?.handler?.disable(); } catch {}
    const h = fritt
      ? new L.Draw.Polygon(map, { allowIntersection: false, showArea: false, shapeOptions: _bevakningStil })
      : new L.Draw.Rectangle(map, { shapeOptions: _bevakningStil });
    h.enable();
    if (_bevakningRitning) _bevakningRitning.handler = h;
    openPanel(ritlistHtml("watch",
      fritt ? "Tryck ut hörnen på kartan. Avsluta genom att trycka på första punkten igen."
            : "Dra med fingret (eller musen) över området du vill bevaka.",
      fritt ? "Dra en rektangel i stället" : "Rita en egen form i stället"), "panel-mini");
    document.getElementById("watchAvbryt").onclick = () => { stopDrawWatch(); closePanel(); };
    document.getElementById("watchByt").onclick = () => starta(!fritt);
  };
  starta(false);
}

// Smal list längst ner medan man ritar: instruktion, byt sätt, avbryt.
function ritlistHtml(prefix, text, bytText) {
  return `
    <div class="bygg-mini">
      <i class="ti ti-pencil" aria-hidden="true" style="font-size:18px;color:var(--green-600);"></i>
      <span style="flex:1;">${text}<button class="ritlist-byt" id="${prefix}Byt">${bytText}</button></span>
      <button class="panel-btn" id="${prefix}Avbryt" style="flex:none;">Avbryt</button>
    </div>`;
}

function onWatchDrawCreated(e) {
  if (!_bevakningRitning) return;
  window._lastDrawCreatedAt = Date.now();
  const layer = e.layer;
  _bevakningRitning.lager.clearLayers();
  _bevakningRitning.lager.addLayer(layer);

  let kvm = null;
  try {
    const ll = layer.getLatLngs();
    const ring = Array.isArray(ll[0]) ? ll[0] : ll;
    if (L.GeometryUtil && ring.length >= 3) kvm = L.GeometryUtil.geodesicArea(ring);
  } catch {}

  const forStort = kvm != null && kvm > BEVAKNING_MAX_KVM;
  const ytaText = kvm == null ? "" : kvm >= 1e6
    ? `${(kvm / 1e6).toLocaleString("sv-SE", { maximumFractionDigits: 1 })} km²`
    : `${(Math.round(kvm / 100) * 100).toLocaleString("sv-SE")} m²`;

  openPanel(`
    <button class="panel-close" id="cancelWatchBtn2">✕</button>
    <div class="panel-eyebrow">Bevaka ett område</div>
    <div class="panel-name" style="font-size:15px;">${forStort ? "Området är för stort" : "Vad ska området heta?"}</div>
    ${forStort ? `
      <div style="margin:12px 0;padding:12px;background:var(--clay-soft, #F6E6E0);border-radius:10px;font-size:13px;color:var(--clay);line-height:1.6;">
        Det du ritat är ${ytaText}. Högst 25 km² går att bevaka — ungefär en stadsdel. Rita ett mindre område.
      </div>` : `
      <div style="font-size:12px;color:var(--ink-muted);margin:6px 0 12px;">${ytaText ? "Ca " + ytaText : ""}</div>
      <input id="watchNameInput" class="input" maxlength="60" placeholder="t.ex. Pålsjö, Tågaborg, Kvarteret vid skolan" style="margin-bottom:10px;" />
      <button id="saveWatchBtn" class="btn-primary" style="width:100%;justify-content:center;">
        <i class="ti ti-eye"></i> Bevaka området
      </button>`}
    <button id="redrawWatchBtn" style="display:block;margin:10px auto 0;background:transparent;border:none;font-size:12px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);">
      Rita om
    </button>
  `);

  document.getElementById("cancelWatchBtn2").onclick = () => { stopDrawWatch(); closePanel(); };
  document.getElementById("redrawWatchBtn").onclick = () => startDrawWatch();
  if (forStort) return;

  const input = document.getElementById("watchNameInput");
  setTimeout(() => input?.focus(), 50);
  input?.addEventListener("keydown", ev => { if (ev.key === "Enter") document.getElementById("saveWatchBtn")?.click(); });

  document.getElementById("saveWatchBtn").onclick = async () => {
    const btn = document.getElementById("saveWatchBtn");
    if (btn) btn.disabled = true;
    const namn = (input?.value || "").trim() || "Mitt område";
    let geom;
    try { geom = layer.toGeoJSON().geometry; } catch { geom = null; }
    if (!geom) { toast("Kunde inte läsa formen. Rita om."); if (btn) btn.disabled = false; return; }
    let nid;
    try {
      nid = await bevakningRpc("spara_bevakning", { vem: enhetsId(), rubrik: namn, form: JSON.stringify(geom) });
    } catch (e) {
      if (btn) btn.disabled = false;
      console.warn("spara_bevakning:", e.message);
      toast(e.anvandarText || "Kunde inte spara området just nu. Försök igen.");
      return;
    }
    stopDrawWatch();
    MINA_BEVAKNINGAR = null;
    await hamtaBevakningar();
    // En hämtning som redan var på väg kan ha startat före sparningen och
    // sakna det nya området. Hämta då en gång till.
    if (!MINA_BEVAKNINGAR?.some(b => b.id === nid)) { MINA_BEVAKNINGAR = null; await hamtaBevakningar(); }
    drawWatchedAreas();
    toast(`${namn} bevakas.`);
    openPanel(`
      <div style="text-align:center;padding:20px 16px;">
        <div style="width:48px;height:48px;border-radius:50%;background:var(--green-50);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;">
          <i class="ti ti-eye" style="font-size:24px;color:var(--green-600);"></i>
        </div>
        <div style="font-size:16px;font-weight:500;color:var(--ink);margin-bottom:8px;">${escapeHtmlBasic(namn)} bevakas</div>
        <div style="font-size:13px;color:var(--ink-soft);line-height:1.6;margin-bottom:20px;">
          På Min sida ser du de mest gillade husen här och vad som hänt sedan du var inne senast.
        </div>
        <button onclick="closePanel();navigate('dashboard')" class="btn-primary" style="width:100%;justify-content:center;">Till Min sida</button>
        <button onclick="startDrawWatch()" style="display:block;margin:10px auto 0;background:transparent;border:none;font-size:12px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);">Rita ett område till</button>
      </div>
    `);
  };
}

// Kortet "Dina områden" på Min sida. Ritas med det som finns och fylls
// på när servern svarat — se renderDashboard.
function bevakningarKortHtml() {
  const lista = MINA_BEVAKNINGAR;
  const laddar = lista === null;
  const rad = (b) => {
    const id = escapeHtmlBasic(b.id);
    const namn = escapeHtmlBasic(b.namn);
    // Till onclick-strängar: citattecken bort FÖRE escapning, annars blir
    // &#39; ett ' igen i attributet och bryter JavaScript-strängen.
    const namnJs = escapeHtmlBasic(String(b.namn || "").replace(/['"\\]/g, ""));
    const topp = Array.isArray(b.topp) ? b.topp : [];
    return `
      <div style="padding:14px 0;border-top:1px solid var(--line, #E4E8DC);">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
          <div style="min-width:0;">
            <div style="font-family:var(--font-display);font-weight:500;font-size:16px;color:var(--green-900);">${namn}</div>
            <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">
              <span style="font-family:var(--font-data);">${Number(b.fastigheter || 0).toLocaleString("sv-SE")}</span> fastigheter ·
              <span style="font-family:var(--font-data);">${Number(b.gillanden || 0).toLocaleString("sv-SE")}</span> gillanden
            </div>
          </div>
          ${b.nya > 0 ? `<span style="flex-shrink:0;background:var(--honey-soft);color:var(--green-900);border-radius:999px;padding:4px 11px;font-size:12px;font-weight:500;">${b.nya} ${b.nya === 1 ? "nytt gillande" : "nya gillanden"}</span>` : ""}
        </div>
        ${topp.length ? `
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:4px;">
            ${topp.map(t => `
              <button onclick="openParcelById('${escapeHtmlBasic(String(t.fid))}','${escapeHtmlBasic(String(t.beteckning || "").replace(/['"\\]/g, ""))}','dashboard')"
                style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--green-50);border:none;border-radius:8px;padding:8px 11px;cursor:pointer;text-align:left;font-family:var(--font-body);">
                <span class="beteckning" style="font-size:12px;">${escapeHtmlBasic(t.beteckning || "Okänd")}</span>
                <span style="font-size:12px;color:var(--ink-soft);white-space:nowrap;"><i class="ti ti-thumb-up" style="font-size:12px;"></i> ${t.antal}</span>
              </button>`).join("")}
          </div>` : `
          <div style="margin-top:8px;font-size:12px;color:var(--ink-muted);">Ingen har gillat något här ännu. Det syns här när någon gör det.</div>`}
        <div style="display:flex;gap:14px;margin-top:10px;">
          <button onclick="openWatchedArea('${id}')" style="background:none;border:none;padding:0;font-size:12px;font-weight:500;color:var(--green-600);cursor:pointer;font-family:var(--font-body);">
            <i class="ti ti-map-2"></i> Visa på kartan
          </button>
          <button onclick="removeWatchedArea('${id}', '${namnJs}')" style="background:none;border:none;padding:0;font-size:12px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);">
            Sluta bevaka
          </button>
        </div>
      </div>`;
  };

  return `
    <div class="card" id="watchCard" style="margin-bottom:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div class="card-title" style="margin:0;">Dina områden</div>
        ${lista && lista.length < 10 ? `<button onclick="openWatchDraw()" class="btn-ghost" style="font-size:12px;padding:6px 12px;"><i class="ti ti-plus"></i> Nytt område</button>` : ""}
      </div>
      ${laddar ? `<div id="watchLoading" style="font-size:13px;color:var(--ink-muted);padding:12px 0 2px;">Hämtar…</div>`
        : lista.length ? lista.map(rad).join("") : `
        <div style="font-size:13px;color:var(--ink-soft);line-height:1.6;padding:10px 0 4px;">
          Rita ett område du är nyfiken på — ett kvarter, en gata, en by. Här ser du sedan de mest gillade husen där och vad som hänt sedan du var inne senast.
        </div>
        <button onclick="openWatchDraw()" class="btn-primary" style="margin-top:8px;"><i class="ti ti-pencil"></i> Rita ett område</button>`}
      <div style="font-size:11px;color:var(--ink-muted);margin-top:12px;">E-postnotiser kommer senare — tills vidare syns allt nytt här.</div>
    </div>`;
}

const BBOX_MAX_ROWS = 3000;
const BBOX_PAD = 0.2;               // hämta 20 % utanför vyn åt varje håll
const BBOX_MAX_SPLIT_DEPTH = 2;     // avkortat svar delas i fyra, högst två gånger
const BBOX_TIMEOUT_MS = 20000;

const _parcelStore = new Map();     // `${fastighet_id}#${omrade}` → feature
const _parcelIds = new Set();
const _loadedAreas = [];            // [minlon, minlat, maxlon, maxlat]
let _parcelLoadBusy = false, _parcelLoadAgain = false, _parcelLoadDebounce = null;
let _parcelLoadErrorAt = 0, _parcelLoadToastShown = false;

// Den gamla filen låg sparad här, 2,9 MB. Den läses inte längre.
try { localStorage.removeItem(LS_GEOJSON); } catch {}

// En fastighet kan ha flera skiften — ett objekt per område, samma fastighet_id.
function parcelFeatureKey(f) {
  const p = f.properties || {};
  return `${p.fastighet_id}#${p.omrade ?? f.id ?? ""}`;
}

function areaContains(a, b) {
  return a[0] <= b[0] && a[1] <= b[1] && a[2] >= b[2] && a[3] >= b[3];
}

// Täcks vyn av de hämtade områdena tillsammans? Vyn delas längs alla
// områdeskanter som skär den. Varje delruta ligger då helt innanför eller
// helt utanför varje område, så dess mittpunkt avgör.
function isAreaCovered(v) {
  const hits = _loadedAreas.filter(a => a[0] < v[2] && a[2] > v[0] && a[1] < v[3] && a[3] > v[1]);
  if (!hits.length) return false;
  if (hits.some(a => areaContains(a, v))) return true;
  const cuts = (lo, hi, i, j) => [...new Set([lo, hi, ...hits.flatMap(a => [a[i], a[j]]).filter(x => x > lo && x < hi)])].sort((p, q) => p - q);
  const xs = cuts(v[0], v[2], 0, 2), ys = cuts(v[1], v[3], 1, 3);
  for (let i = 0; i < xs.length - 1; i++) {
    for (let j = 0; j < ys.length - 1; j++) {
      const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
      if (!hits.some(a => a[0] <= cx && cx <= a[2] && a[1] <= cy && cy <= a[3])) return false;
    }
  }
  return true;
}

async function fetchParcelsBbox(a) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), BBOX_TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE_URL}/rest/v1/rpc/fastigheter_bbox`, {
      method: "POST",
      headers: { "apikey": API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ minlon: a[0], minlat: a[1], maxlon: a[2], maxlat: a[3], maxrows: BBOX_MAX_ROWS }),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const gj = await res.json();
    if (!Array.isArray(gj?.features)) throw new Error("oväntat svar");
    return gj.features;
  } finally { clearTimeout(timer); }
}

// Nås maxrows är svaret avkortat. Då delas området i fyra och hämtas om,
// annars hade det blivit hål i kartan i de tätaste kvarteren.
async function loadParcelArea(a, depth, out) {
  const feats = await fetchParcelsBbox(a);
  if (feats.length >= BBOX_MAX_ROWS && depth < BBOX_MAX_SPLIT_DEPTH) {
    const mx = (a[0] + a[2]) / 2, my = (a[1] + a[3]) / 2;
    await Promise.all([
      [a[0], a[1], mx, my], [mx, a[1], a[2], my],
      [a[0], my, mx, a[3]], [mx, my, a[2], a[3]],
    ].map(q => loadParcelArea(q, depth + 1, out)));
    return;
  }
  out.features.push(...feats);
  if (feats.length < BBOX_MAX_ROWS) out.areas.push(a);
  else out.truncated = true;
}

function mergeParcelFeatures(features) {
  let added = 0;
  for (const f of features) {
    if (!f?.properties?.fastighet_id || !f.geometry) continue;
    const k = parcelFeatureKey(f);
    if (_parcelStore.has(k)) continue;
    _parcelStore.set(k, f);
    _parcelIds.add(String(f.properties.fastighet_id));
    added++;
  }
  return added;
}

function showParcelStore() {
  addGeoJsonToMap({ type: "FeatureCollection", features: [..._parcelStore.values()] },
                  { keepView: true, silent: _parcelLoadToastShown });
  _parcelLoadToastShown = true;
  updateMapStatus(_parcelIds.size);
  addClaimedMarkers();
}

function showZoomStatusIfEmpty() {
  if (_parcelIds.size) { updateMapStatus(_parcelIds.size); return; }
  const el = document.getElementById("mapStatus");
  if (el) el.textContent = "Zooma in för att hämta fastigheter";
}

// Sparade objekt kan be om en fastighet som inte hämtats än. Då flyttas kartan
// dit först; hämtningen läser in den och consumePendingParcelFocus tar vid.
function focusPendingParcelFromMeta() {
  const pending = window._pendingParcelFocus;
  if (!pending || !map) return;
  const loaded = [..._parcelStore.values()].some(f => String(f.properties.fastighet_id) === pending.pid);
  if (loaded) return;
  const m = loadState().parcelMeta?.[pending.pid];
  if (m?.lat && m?.lon) {
    pending.awaitingFetch = true;
    map.setView([m.lat, m.lon], 17);
  }
}

// Hämtningen är klar eller behövdes inte — nu får fokus ge besked.
function settlePendingParcelFocus() {
  const pending = window._pendingParcelFocus;
  if (!pending?.awaitingFetch) return;
  pending.awaitingFetch = false;
  consumePendingParcelFocus();
}

function scheduleParcelLoad() {
  clearTimeout(_parcelLoadDebounce);
  _parcelLoadDebounce = setTimeout(loadParcelsForView, 250);
}

async function loadParcelsForView() {
  if (!map || map.getZoom() < PARCEL_MIN_ZOOM) return;
  if (_parcelLoadBusy) { _parcelLoadAgain = true; return; }

  const b = map.getBounds();
  if (isAreaCovered([b.getWest(), b.getSouth(), b.getEast(), b.getNorth()])) {
    settlePendingParcelFocus();
    return;
  }

  const p = b.pad(BBOX_PAD);
  const want = [p.getWest(), p.getSouth(), p.getEast(), p.getNorth()];
  const out = { features: [], areas: [], truncated: false };
  _parcelLoadBusy = true;
  const statusEl = document.getElementById("mapStatus");
  if (statusEl) statusEl.textContent = "Hämtar fastighetsdata...";

  let failed = null;
  try { await loadParcelArea(want, 0, out); }
  catch (err) { failed = err; }

  // Även vid fel behålls det som hann komma fram.
  _loadedAreas.push(...out.areas);
  if (mergeParcelFeatures(out.features) > 0) showParcelStore();
  else showZoomStatusIfEmpty();
  if (out.truncated) console.warn("[ifound] Fastighetssvaret avkortat även efter delning — området hämtas om vid nästa förflyttning.");
  if (failed) {
    console.error("[ifound] Kunde inte hämta fastighetsdata:", failed.message);
    if (Date.now() - _parcelLoadErrorAt > 30000) toast("Kunde inte hämta fastighetsdata — försök igen om en stund.");
    _parcelLoadErrorAt = Date.now();
    if (!_parcelIds.size) {
      const el = document.getElementById("mapStatus");
      if (el) el.textContent = "Kunde inte ladda fastighetsdata";
    }
  }
  settlePendingParcelFocus();

  _parcelLoadBusy = false;
  if (_parcelLoadAgain) { _parcelLoadAgain = false; scheduleParcelLoad(); }
}

// =========================
// GATUNAMN PÅ KARTAN
//
// Ritas av oss själva ur Lantmäteriets adressdata i stället för att komma
// som färdiga bilder från en kartleverantör. Därmed styr vi typsnitt,
// täthet och zoomnivå — och slipper både API-nycklar och vattenstämplar.
//
// Namnen ligger i labelsPane, som släpper igenom klick, så de aldrig
// kommer i vägen för en fastighet.
// =========================
const LABEL_MIN_ZOOM = 16;
const LABEL_MAX_PER_ZOOM = { 16: 22, 17: 34, 18: 48, 19: 60, 20: 60 };
const NUMMER_MIN_ZOOM = 18;                       // husnummer först riktigt nära
const NUMMER_MAX_PER_ZOOM = { 18: 90, 19: 160, 20: 220 };

let labelLayer = null;
let _labelDebounce = null, _labelBusy = false;

function scheduleLabelLoad() {
  clearTimeout(_labelDebounce);
  _labelDebounce = setTimeout(loadLabelsForView, 300);
}

function clearLabels() {
  if (labelLayer) { try { labelLayer.remove(); } catch {} labelLayer = null; }
}

async function loadLabelsForView() {
  if (!map) return;
  const z = map.getZoom();
  if (z < LABEL_MIN_ZOOM) { clearLabels(); return; }
  if (_labelBusy) return;
  _labelBusy = true;
  try {
    const b = map.getBounds();
    const res = await fetch(`${API_BASE_URL}/rest/v1/rpc/etiketter_bbox`, {
      method: "POST",
      headers: { "apikey": API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        minlon: b.getWest(), minlat: b.getSouth(), maxlon: b.getEast(), maxlat: b.getNorth(),
        maxrows: LABEL_MAX_PER_ZOOM[z] || 60,
        med_nummer: z >= NUMMER_MIN_ZOOM,
        maxnummer: NUMMER_MAX_PER_ZOOM[z] || 220,
      }),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const rows = await res.json();
    if (Array.isArray(rows)) drawLabels(rows);
  } catch (err) {
    console.warn("[ifound] Kunde inte hämta gatunamn:", err.message);
  } finally {
    _labelBusy = false;
  }
}

// Texten ska läsas vänster till höger. Servern räknar gatans riktning, men
// en gata som pekar åt sydväst ger en vinkel som vänder texten upp och ned.
function labelVinkel(v) {
  let a = Number(v) || 0;
  while (a > 90) a -= 180;
  while (a < -90) a += 180;
  return a;
}

// Namn som skulle hamna ovanpå varandra hoppas över. Gatunamnen kommer först
// i svaret och får därför platsen före husnumren, och servern sorterar
// gatorna efter antal adresser så att det som faller bort är småvägar.
function drawLabels(rows) {
  if (!map) return;
  clearLabels();
  if (!map.getPane("labelsPane")) return;
  labelLayer = L.layerGroup();
  const placerade = [];

  for (const r of rows) {
    if (!r?.namn || r.lat == null || r.lon == null) continue;
    const arNummer = r.typ === "nummer";
    const p = map.latLngToContainerPoint([r.lat, r.lon]);
    const bredd = arNummer ? r.namn.length * 5.6 + 4 : r.namn.length * 6.2;
    const hojd = arNummer ? 12 : 15;
    const ruta = { x1: p.x - bredd / 2, x2: p.x + bredd / 2, y1: p.y - hojd / 2, y2: p.y + hojd / 2 };
    if (placerade.some(q => ruta.x1 < q.x2 && ruta.x2 > q.x1 && ruta.y1 < q.y2 && ruta.y2 > q.y1)) continue;
    placerade.push(ruta);

    const stil = arNummer
      ? "font-size:10px;font-weight:400;color:rgba(255,255,255,.85);"
      : "font-size:11px;font-weight:500;color:#fff;letter-spacing:.01em;";
    const vridning = arNummer ? "" : ` rotate(${labelVinkel(r.vinkel)}deg)`;

    labelLayer.addLayer(L.marker([r.lat, r.lon], {
      pane: "labelsPane",
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: "",
        iconSize: null,
        html: `<span style="font-family:var(--font-body);${stil}`
            + `text-shadow:0 1px 2px rgba(0,0,0,.95),0 0 4px rgba(0,0,0,.7);white-space:nowrap;`
            + `transform:translate(-50%,-50%)${vridning};display:inline-block;">${r.namn}</span>`,
      }),
    }));
  }
  labelLayer.addTo(map);
}

// Namnet står kvar eftersom kartvyn och sökningen anropar det. Det laddar
// inte längre helsingborg_centrum.geojson utan visar det som hämtats i
// sessionen och hämtar det som saknas för vyn.
function autoLoadCentrum() {
  // Först: ligger en sparad fastighet utanför det hämtade, flytta dit och
  // markera att hämtning väntar. Annars ger fokus upp när lagret visas nedan.
  focusPendingParcelFromMeta();
  scheduleLabelLoad();
  if (_parcelStore.size) showParcelStore();
  else { showZoomStatusIfEmpty(); addClaimedMarkers(); }
  loadParcelsForView();
}

function updateMapStatus(count) {
  const el = document.getElementById("mapStatus");
  if (el) el.textContent = count.toLocaleString("sv-SE") + " fastigheter laddade";
}

async function feedSearch(query, dropdown, input) {
  dropdown.style.display = "block";
  dropdown.innerHTML = '<div style="padding:12px 16px;font-size:12px;color:var(--ink-muted);">Söker...</div>';

  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=6&countrycodes=se&accept-language=sv&polygon_geojson=1`;
    const res = await fetch(url);
    const results = await res.json();

    if (!results.length) {
      dropdown.innerHTML = '<div style="padding:12px 16px;font-size:12px;color:var(--ink-muted);">Inga resultat</div>';
      return;
    }

    window._feedSearchResults = results;

    dropdown.innerHTML = results.map((r, idx) => {
      const name = r.display_name.split(",").slice(0,2).join(", ");
      return `<div data-idx="${idx}"
        style="padding:11px 16px;font-size:13px;color:var(--ink);cursor:pointer;border-bottom:0.5px solid rgba(17,24,39,.06);display:flex;align-items:center;gap:10px;"
        onmouseover="this.style.background='#F9F6F1'" onmouseout="this.style.background=''">
        <i class="ti ti-map-pin" style="font-size:14px;color:var(--accent);flex-shrink:0;" aria-hidden="true"></i>
        <span>${name}</span>
      </div>`;
    }).join('');

    dropdown.querySelectorAll('[data-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const r = window._feedSearchResults[parseInt(el.dataset.idx)];
        if (!r) return;
        // Ta med sökningen till kartan och zooma in på området, precis som förstasidans sök
        const q = r.display_name.split(',').slice(0,2).join(',');
        const recent = JSON.parse(localStorage.getItem('ifound_recent_searches') || '[]');
        localStorage.setItem('ifound_recent_searches', JSON.stringify([q, ...recent.filter(x => x !== q)].slice(0, 5)));
        currentView = "map";
        render();
        setTimeout(() => {
          if (typeof map !== 'undefined' && map) { try { map.invalidateSize(); } catch {} }
          mapSelectLocation(q, r.lat, r.lon, r.boundingbox || null, r.geojson || null);
        }, 500);
      });
    });
  } catch {
    dropdown.innerHTML = '<div style="padding:12px 16px;font-size:12px;color:var(--ink-muted);">Sökning misslyckades</div>';
  }
}

// =========================
// SÖK — egen server först, Nominatim som reserv
//
// sok() på servern letar i fastighetsbeteckningar, adresser, gatunamn och
// orter i hela Skåne. Nominatim kan ingen av delarna: den känner varken till
// fastighetsbeteckningar eller små byar. Den behålls för resten av landet,
// där vi inte har data.
// =========================
const SOK_ETIKETT = { fastighet: "Fastighet", adress: "Adress", gata: "Gata", ort: "Ort" };

// Sök från startsidan (knappen eller en tidigare sökning): öppna kartan,
// sök direkt och gå till första träffen. Förut fylldes kartans sökfält i
// och första förslaget klickades efter en fast väntan — kom svaret senare
// hände ingenting.
function sokFranStart(q) {
  q = String(q || "").trim();
  if (!q) return;
  try {
    const recent = JSON.parse(localStorage.getItem("ifound_recent_searches") || "[]");
    localStorage.setItem("ifound_recent_searches", JSON.stringify([q, ...recent.filter(r => r !== q)].slice(0, 5)));
  } catch {}
  oppnaKartanOch(async (input, dropdown) => {
    input.value = q;
    await mapSearch(q, dropdown, input);
    const forsta = (window._sokTraffar || [])[0];
    if (forsta && dropdown.querySelector("[data-idx]")) valjSokTraff(forsta);
  });
}

// Byt till kartan och kör fn när kartan och sökfältet finns.
function oppnaKartanOch(fn) {
  currentView = "map";
  render();
  let forsok = 0;
  const vanta = setInterval(() => {
    const input = document.getElementById("addressSearch");
    const dropdown = document.getElementById("searchDropdown");
    if (!(map && input && dropdown)) { if (++forsok > 40) clearInterval(vanta); return; }
    clearInterval(vanta);
    try { map.invalidateSize(); } catch {}
    fn(input, dropdown);
  }, 100);
}

// Förslag medan man skriver i startsidans sökfält (30 nov 2026). Samma
// sökning som kartan. Klick eller Enter på ett förslag går direkt till det.
function kopplaSokforslag(input, lista, vidEnter) {
  if (!input || !lista) return;
  let timer = null, nr = 0, traffar = [], vald = -1;
  const stang = () => { lista.hidden = true; vald = -1; input.setAttribute("aria-expanded", "false"); };
  const markera = () => lista.querySelectorAll(".hero-forslag-rad").forEach((el, i) => el.classList.toggle("aktiv", i === vald));
  const valj = h => {
    stang();
    try {
      const recent = JSON.parse(localStorage.getItem("ifound_recent_searches") || "[]");
      localStorage.setItem("ifound_recent_searches", JSON.stringify([h.namn, ...recent.filter(r => r !== h.namn)].slice(0, 5)));
    } catch {}
    oppnaKartanOch(inp => { inp.value = h.namn; valjSokTraff(h); });
  };
  const visa = () => {
    if (!traffar.length) {
      lista.innerHTML = `<div class="hero-forslag-tom">Inga träffar. Sökningen täcker Skåne än så länge.</div>`;
    } else {
      lista.innerHTML = traffar.map((h, i) => `
        <div class="hero-forslag-rad" role="option" data-i="${i}">
          <i class="ti ${h.typ === "fastighet" ? "ti-home" : "ti-map-pin"}" aria-hidden="true"></i>
          <span style="min-width:0;">
            <span class="hero-forslag-namn ${h.typ === "fastighet" ? "beteckning" : ""}">${escapeHtmlBasic(h.namn || "")}</span>
            <span class="hero-forslag-typ">${SOK_ETIKETT[h.typ] || ""}${h.plats ? " · " + escapeHtmlBasic(h.plats) : ""}</span>
          </span>
        </div>`).join("");
    }
    lista.hidden = false;
    input.setAttribute("aria-expanded", "true");
  };
  input.addEventListener("input", () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (q.length < 2) { stang(); return; }
    timer = setTimeout(async () => {
      const mitt = ++nr;
      let h = [];
      try { h = await sokSmart(q); } catch {}
      if (mitt !== nr || input.value.trim() !== q) return;   // ett nyare svar är på väg
      traffar = h.slice(0, 6); vald = -1;
      visa();
    }, 220);
  });
  input.addEventListener("keydown", e => {
    if (!lista.hidden && traffar.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      vald = (vald + (e.key === "ArrowDown" ? 1 : -1) + traffar.length) % traffar.length;
      markera();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (!lista.hidden && vald >= 0 && traffar[vald]) valj(traffar[vald]);
      else { stang(); vidEnter?.(); }
    } else if (e.key === "Escape") stang();
  });
  // mousedown i stället för click, så att fältet inte hinner tappa fokus först
  lista.addEventListener("mousedown", e => {
    const rad = e.target.closest(".hero-forslag-rad");
    if (!rad) return;
    e.preventDefault();
    const h = traffar[parseInt(rad.dataset.i, 10)];
    if (h) valj(h);
  });
  input.addEventListener("blur", () => setTimeout(stang, 150));
  input.addEventListener("focus", () => { if (traffar.length && input.value.trim().length >= 2) visa(); });
}

// Sökning som tål ort efter adressen: "Juligatan 2, Helsingborg" och
// "Juligatan 2 Helsingborg" provas också utan orten.
async function sokSmart(q) {
  let hits = await sokIfound(q);
  if (hits.length) return hits;
  const varianter = [];
  if (q.includes(",")) varianter.push(q.split(",")[0].trim());
  const utanOrt = q.replace(/,/g, " ").trim().replace(/\s+[A-Za-zÅÄÖåäöÉé-]{3,}$/, "");
  if (/\d/.test(utanOrt) && utanOrt !== q) varianter.push(utanOrt.trim());
  for (const v of varianter) {
    if (!v || v === q) continue;
    hits = await sokIfound(v);
    if (hits.length) return hits;
  }
  return [];
}

async function sokIfound(q) {
  const res = await fetch(`${API_BASE_URL}/rest/v1/rpc/sok`, {
    method: "POST",
    headers: { "apikey": API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ q, maxrows: 8 }),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const rows = await res.json();
  return Array.isArray(rows) ? rows : [];
}

function valjSokTraff(h) {
  const dropdown = document.getElementById("searchDropdown");
  if (dropdown) dropdown.style.display = "none";
  const input = document.getElementById("addressSearch");
  if (input) input.value = h.namn;
  if (!map) return;

  // Fastigheten kanske inte är hämtad än. Samma väg som Sparade objekt:
  // markera att fokus väntar, flytta kartan, låt hämtningen öppna panelen.
  if (h.fastighet_id) {
    window._pendingParcelFocus = { pid: String(h.fastighet_id), name: h.namn, awaitingFetch: true };
  }
  if (window._areaHighlight) { try { window._areaHighlight.remove(); } catch {} window._areaHighlight = null; }
  const zoom = h.typ === "ort" ? 14 : h.typ === "gata" ? 16 : 18;
  map.setView([h.lat, h.lon], zoom);
}

async function mapSearch(query, dropdown, input) {
  dropdown.style.display = "block";
  dropdown.innerHTML = '<div style="padding:12px 16px;font-size:12px;color:var(--ink-muted);">Söker...</div>';

  let hits = [];
  try { hits = await sokSmart(query); }
  catch (err) { console.warn("[ifound] Sökningen mot egen server misslyckades:", err.message); }

  // Betan täcker bara Skåne. Nominatim tog förut över här, men gav bara
  // träffar där kartan saknar fastigheter.
  if (!hits.length) {
    dropdown.innerHTML = '<div style="padding:12px 16px;font-size:12px;color:var(--ink-muted);line-height:1.5;">Inga träffar. Sökningen täcker Skåne än så länge.</div>';
    return;
  }

  window._sokTraffar = hits;
  dropdown.innerHTML = hits.map((h, idx) => `
    <div data-idx="${idx}"
      style="padding:10px 16px;font-size:13px;color:var(--ink);cursor:pointer;border-bottom:0.5px solid rgba(17,24,39,.06);display:flex;align-items:center;gap:10px;"
      onmouseover="this.style.background='#F9F6F1'" onmouseout="this.style.background=''">
      <i class="ti ${h.typ === "fastighet" ? "ti-home" : "ti-map-pin"}" style="font-size:14px;color:var(--accent);flex-shrink:0;" aria-hidden="true"></i>
      <span style="min-width:0;">
        <span style="display:block;${h.typ === "fastighet" ? "font-family:var(--font-data);letter-spacing:.04em;" : ""}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h.namn}</span>
        <span style="display:block;font-size:11px;color:var(--ink-muted);">${SOK_ETIKETT[h.typ] || ""}${h.plats ? " · " + h.plats : ""}</span>
      </span>
    </div>`).join("");

  dropdown.querySelectorAll("[data-idx]").forEach(el => {
    el.addEventListener("click", () => {
      const h = window._sokTraffar[parseInt(el.dataset.idx)];
      if (h) valjSokTraff(h);
    });
  });
}

function mapSelectLocation(name, lat, lon, bbox, geojson) {
  const input    = document.getElementById("addressSearch");
  const dropdown = document.getElementById("searchDropdown");
  const shortName = name.split(",")[0];
  if (input) input.value = shortName;
  if (dropdown) dropdown.style.display = "none";

  if (bbox) {
    // Zoom to area bounds
    const bounds = [[parseFloat(bbox[0]), parseFloat(bbox[2])], [parseFloat(bbox[1]), parseFloat(bbox[3])]];
    if (map) {
      map.fitBounds(bounds, { padding: [40, 40] });
      // Reload parcels if layer missing after navigation
      if (!parcelsLayer) {
        autoLoadCentrum();
        setTimeout(addClaimedMarkers, 600);
      }
    }

    // Draw area highlight
    if (window._areaHighlight) { window._areaHighlight.remove(); window._areaHighlight = null; }
    if (geojson) {
      window._areaHighlight = L.geoJSON(geojson, {
        style: { color: '#B8233A', weight: 2.5, fillColor: '#B8233A', fillOpacity: 0.07, dashArray: '6,4', interactive: false }
      }).addTo(map);
    } else {
      window._areaHighlight = L.rectangle(bounds, {
        color: '#B8233A', weight: 2, fillColor: '#B8233A', fillOpacity: 0.06, dashArray: '6,4', interactive: false
      }).addTo(map);
    }

    // Show area results card
    showMapAreaCard(shortName, bounds);
  } else {
    if (map) map.setView([parseFloat(lat), parseFloat(lon)], 17);
  }
}

function showMapAreaCard(areaName, bounds) {
  // Remove existing card
  const existing = document.getElementById('map-area-card');
  if (existing) existing.remove();

  // Count parcels in area
  let count = 0;
  const minLat = bounds[0][0], minLon = bounds[0][1];
  const maxLat = bounds[1][0], maxLon = bounds[1][1];

  try {
    const cached = lastGeoJson;   // det som hämtats hittills i sessionen
    if (cached?.features?.length) {
      const gj = cached;
      count = (gj.features || []).filter(f => {
        const g = f.geometry;
        const coords = g?.type === 'Polygon' ? g.coordinates[0] : g?.type === 'MultiPolygon' ? g.coordinates[0][0] : null;
        if (!coords?.length) return false;
        const lons = coords.map(p=>p[0]), lats = coords.map(p=>p[1]);
        const cx = lons.reduce((a,b)=>a+b)/lons.length;
        const cy = lats.reduce((a,b)=>a+b)/lats.length;
        return cx >= minLon && cx <= maxLon && cy >= minLat && cy <= maxLat;
      }).length;
    }
  } catch {}

  const DEMO_PROPS = [
    { name:"Pålsjö 4:7",      meta:"Villa · 240 kvm",  likes:18, img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=120&q=60" },
    { name:"Laröd 3:19",      meta:"Gård · 5 200 kvm", likes:41, img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=120&q=60" },
    { name:"Fredriksdal 6:1", meta:"Villa · 5,75 mkr",  likes:19, img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=120&q=60" },
  ];

  const card = document.createElement('div');
  card.id = 'map-area-card';
  card.className = 'map-area-card';

  const isMobileCard = window.matchMedia('(max-width: 768px)').matches;

  card.innerHTML = `
    <!-- Header — always visible, click to toggle -->
    <div id="areaCardHeader" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;" onclick="toggleMapAreaCard()">
      <div>
        <div style="font-size:13px;font-weight:500;color:var(--green-900);letter-spacing:-.02em;">${areaName}</div>
        <div style="font-size:11px;color:#999;margin-top:1px;">${count ? count.toLocaleString('sv-SE') + ' fastigheter' : 'Område markerat'}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <i id="areaCardChevron" class="ti ti-chevron-up" style="font-size:16px;color:#999;transition:transform .2s;${isMobileCard ? 'transform:rotate(180deg);' : ''}" aria-hidden="true"></i>
        <button onclick="event.stopPropagation();closeMapAreaCard()" style="width:24px;height:24px;border-radius:50%;border:none;background:var(--surface-2);color:var(--ink-soft);font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">✕</button>
      </div>
    </div>

    <!-- Body — collapsible, hopfälld från start på mobil så kartan syns -->
    <div id="areaCardBody" style="border-top:${isMobileCard ? 'none' : '0.5px solid #F0F0F0'};overflow:hidden;transition:max-height .25s ease;max-height:${isMobileCard ? '0px' : '400px'};">
      <div style="max-height:240px;overflow-y:auto;">
        ${DEMO_PROPS.map(p => `
          <div style="display:flex;gap:10px;align-items:center;padding:10px 14px;border-bottom:0.5px solid #F8F8F8;cursor:pointer;" onmouseover="this.style.background='#FAFAF8'" onmouseout="this.style.background=''">
            <img src="${p.img}" style="width:42px;height:42px;border-radius:8px;object-fit:cover;flex-shrink:0;" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:12px;font-weight:500;color:var(--green-900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</div>
              <div style="font-size:11px;color:#999;margin-top:1px;">${p.meta}</div>
            </div>
            <div style="font-size:11px;color:var(--accent);font-weight:500;">♡ ${p.likes}</div>
          </div>
        `).join('')}
      </div>
      <div style="padding:10px 14px;display:flex;flex-direction:column;gap:8px;">
        <button onclick="closeMapAreaCard()" style="width:100%;padding:9px;border-radius:9px;background:var(--accent);color:#fff;border:none;font-size:13px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
          Utforska alla i ${areaName}
        </button>
        <button id="followAreaBtn" onclick="bevakaSoktOmrade('${escapeHtmlBasic(String(areaName).replace(/['"\\]/g, ""))}')" style="width:100%;padding:8px;border-radius:9px;background:#fff;color:var(--ink-soft);border:0.5px solid rgba(17,24,39,.14);font-size:12px;font-weight:500;font-family:var(--font-body);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
          <i class="ti ti-eye" aria-hidden="true"></i> Bevaka ${escapeHtmlBasic(areaName)}
        </button>
        <button onclick="closeMapAreaCard();startDrawWatch();" style="background:transparent;border:none;font-size:11.5px;color:var(--ink-muted);cursor:pointer;font-family:var(--font-body);text-decoration:underline;">
          Rita ett eget område i stället
        </button>
      </div>
    </div>
  `;

  // Append to body (fixed position)
  document.body.appendChild(card);
}

// "Följ område" var en lokal dubblett av Bevaka område. Nu sparas det sökta
// området som en bevakning på servern. Servern avvisar för stora områden
// (över 25 km²) med ett meddelande skrivet för användaren.
async function bevakaSoktOmrade(areaName) {
  const btn = document.getElementById("followAreaBtn");
  let geom = null;
  try {
    const gj = window._areaHighlight?.toGeoJSON();
    const feats = gj?.type === "FeatureCollection" ? gj.features : gj ? [gj] : [];
    geom = feats.map(f => f.geometry).find(g => g?.type === "Polygon") || null;
  } catch {}
  if (!geom) { toast("Området går inte att bevaka som det är. Rita det i stället."); closeMapAreaCard(); startDrawWatch(); return; }
  if (btn) btn.disabled = true;
  try {
    await bevakningRpc("spara_bevakning", { vem: enhetsId(), rubrik: areaName || "Mitt område", form: JSON.stringify(geom) });
  } catch (e) {
    if (btn) btn.disabled = false;
    console.warn("spara_bevakning:", e.message);
    toast(e.anvandarText || "Kunde inte bevaka området just nu. Försök igen.");
    return;
  }
  MINA_BEVAKNINGAR = null;
  await hamtaBevakningar();
  drawWatchedAreas();
  closeMapAreaCard();
  toast(`${areaName} bevakas. Du ser det på Min sida.`);
}

function toggleMapAreaCard() {
  const body = document.getElementById('areaCardBody');
  const chevron = document.getElementById('areaCardChevron');
  if (!body) return;
  const isOpen = body.style.maxHeight !== '0px' && body.style.maxHeight !== '';
  if (isOpen) {
    body.style.maxHeight = '0px';
    body.style.borderTop = 'none';
    if (chevron) chevron.style.transform = 'rotate(180deg)';
  } else {
    body.style.maxHeight = '400px';
    body.style.borderTop = '0.5px solid #F0F0F0';
    if (chevron) chevron.style.transform = 'rotate(0deg)';
  }
}

function closeMapAreaCard() {
  const card = document.getElementById('map-area-card');
  if (card) card.remove();
  if (window._areaHighlight) { window._areaHighlight.remove(); window._areaHighlight = null; }
}


// Ett hus man ville claima innan man hade konto. Sparas lokalt och i kontots
// metadata (om bekräftelselänken öppnas i en annan webbläsare).
const VANTANDE_CLAIM = "ifound_vantande_claim";
function hamtaVantandeClaim() {
  try {
    const v = JSON.parse(localStorage.getItem(VANTANDE_CLAIM) || "null");
    if (v?.pid && Date.now() - (v.t || 0) < 14 * 86400000) return v;
  } catch {}
  return KONTO?.vill_claima?.pid ? KONTO.vill_claima : null;
}
async function fortsattVantandeClaim() {
  if (!KONTO) return;
  const v = hamtaVantandeClaim();
  if (!v) return;
  try { localStorage.removeItem(VANTANDE_CLAIM); } catch {}
  if (KONTO.vill_claima) { KONTO.vill_claima = null; sbKlient().auth.updateUser({ data: { vill_claima: null } }).catch(() => {}); }
  await hamtaMittAgarskap();
  const aktiv = MITT_AGARSKAP && (MITT_AGARSKAP.status === "pending" || MITT_AGARSKAP.status === "verified");
  if (aktiv) return;   // har redan ett ägarskap
  // Den som kom hit för att claima är ägare — hoppa över rollfrågan.
  if (!getProfile().role) { saveProfile({ role: "owner" }); sparaRollPaServern("owner"); }
  setTimeout(() => {
    closeWelcomeFlow();
    if (currentView === "dashboard") render();
    setTimeout(() => { closeWelcomeFlow(); openClaimModal({ pid: v.pid, name: v.name }); }, 150);
  }, 300);
}

function openClaimModal(fastighet) {
  const existing = document.getElementById('claim-modal-overlay');
  if (existing) existing.remove();

  if (!KONTO) {
    // Kom ihåg huset genom registrering och e-postbekräftelse (30 nov 2026).
    if (fastighet?.pid) {
      try { localStorage.setItem(VANTANDE_CLAIM, JSON.stringify({ pid: String(fastighet.pid), name: fastighet.name || "", t: Date.now() })); } catch {}
      openAuthModal('reg', `Skapa ett gratis konto, så fortsätter du med ${escapeHtmlBasic(fastighet.name || "din fastighet")} direkt efteråt.`);
    } else {
      openAuthModal('reg');
      toast("Skapa ett konto för att ansöka om din fastighet.");
    }
    return;
  }
  // Utan vald fastighet: till kartan, där panelen har "Är det här ditt hus?". Beteckningen skrivs aldrig
  // för hand — den måste vara en riktig fastighet ur registret.
  if (!fastighet?.pid) {
    saveMapMode("owner");
    currentView = "map";
    render();
    toast("Tryck på ditt hus på kartan och välj ”Är det här ditt hus?”");
    return;
  }
  window._claimFastighet = { pid: String(fastighet.pid), name: fastighet.name || "" };
  selectedClaimVis = 'private';
  const forNamn = escapeHtmlBasic(KONTO?.namn || "");

  const overlay = document.createElement('div');
  overlay.id = 'claim-modal-overlay';
  // Formuläret är högre än en mobilskärm. Rutan bakom scrollar, och kortet
  // centreras med margin:auto — det ger centrering när det får plats och
  // börjar överst när det inte gör det (align-items:center klipper toppen).
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9000;display:flex;justify-content:center;align-items:flex-start;padding:20px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;';

  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;padding:28px;width:100%;max-width:440px;box-shadow:0 24px 64px rgba(0,0,0,.2);margin:auto 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div>
          <div style="font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:4px;">Claima fastighet</div>
          <div style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:var(--ink);">Verifiera ditt ägande</div>
        </div>
        <button onclick="closeClaimModal()" style="width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--ink-soft);">✕</button>
      </div>

      <div style="background:var(--page-bg);border-radius:12px;padding:14px 16px;margin-bottom:20px;display:flex;align-items:center;gap:12px;">
        <i class="ti ti-home" style="font-size:20px;color:var(--accent);" aria-hidden="true"></i>
        <div>
          <div class="beteckning" style="font-size:13px;color:var(--ink);">${escapeHtmlBasic(fastighet.name || "")}</div>
          <div style="font-size:11px;color:var(--ink-muted);">Fastigheten du valde på kartan</div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:20px;">
        <div>
          <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:6px;">Fullständigt namn</label>
          <input id="claim-name" class="input" placeholder="Anna Lindqvist" value="${forNamn}" style="width:100%;" />
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:6px;">Personnummer</label>
          <input id="claim-pnr" class="input" placeholder="YYYYMMDD-XXXX" maxlength="13" style="width:100%;font-family:monospace;letter-spacing:.05em;" />
          <div style="font-size:11px;color:var(--ink-muted);margin-top:5px;">Används endast för att verifiera ägandet mot fastighetsregistret.</div>
        </div>
      </div>

      <div style="background:var(--accent-soft);border-radius:10px;padding:12px 14px;margin-bottom:20px;display:flex;gap:10px;align-items:flex-start;">
        <i class="ti ti-clock" style="font-size:16px;color:var(--accent);flex-shrink:0;margin-top:1px;" aria-hidden="true"></i>
        <div style="font-size:12px;color:#7F1D1D;line-height:1.5;">Din claim behandlas inom <strong>24 timmar</strong>. Vi verifierar manuellt att uppgifterna stämmer mot fastighetsregistret innan fastigheten kopplas till din profil.</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:20px;">
        <div style="font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);margin-bottom:-6px;">Hur vill du synas?</div>
        ${[
          { id:'vis-private', val:'private', label:'Privat', desc:'Bara du ser statistiken. Syns inte utåt.' },
          { id:'vis-public',  val:'public',  label:'Synlig', desc:'Din profil och bilder syns för besökare.' },
          { id:'vis-sale',    val:'sale',    label:'Till salu eller uthyrning', desc:'Visa pris och ta emot intresse direkt.' },
        ].map((o,i) => `
          <div id="vo-${o.val}" onclick="selectClaimVis('${o.val}')" style="display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-radius:11px;border:1.5px solid ${i===0?'#B8233A':'rgba(17,24,39,.08)'};background:${i===0?'rgba(227,19,44,.03)':'#fff'};cursor:pointer;">
            <div id="radio-${o.val}" style="width:18px;height:18px;border-radius:50%;border:2px solid ${i===0?'#B8233A':'rgba(17,24,39,.18)'};flex-shrink:0;margin-top:1px;display:flex;align-items:center;justify-content:center;background:${i===0?'#B8233A':'transparent'};">
              ${i===0?'<div style="width:6px;height:6px;border-radius:50%;background:#fff;"></div>':''}
            </div>
            <div>
              <div style="font-size:13px;font-weight:500;color:var(--ink);margin-bottom:2px;">${o.label}</div>
              <div style="font-size:11px;color:var(--ink-muted);line-height:1.5;">${o.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="background:var(--surface-2);border-radius:12px;padding:14px 16px;margin-bottom:14px;">
        <div style="font-size:12.5px;font-weight:500;color:var(--ink);margin-bottom:4px;">Bevis för ägandet <span style="font-weight:400;color:var(--ink-muted);">— valfritt nu, kan laddas upp senare</span></div>
        
        ${bevisValjareHtml("claimBevis")}
      </div>

      <label style="display:flex;gap:10px;align-items:flex-start;margin-bottom:16px;cursor:pointer;">
        <input type="checkbox" id="claim-intyg" style="margin-top:3px;width:16px;height:16px;accent-color:var(--green-600);flex-shrink:0;" />
        <span style="font-size:12px;color:var(--ink-soft);line-height:1.55;">
          <strong style="color:var(--ink);">Jag intygar att jag är lagfaren ägare eller delägare till fastigheten.</strong>
          Oriktiga uppgifter leder till att kontot stängs och kan vara brottsliga, till exempel olovlig identitetsanvändning eller urkundsförfalskning.
        </span>
      </label>

      <button id="submitClaimBtn" onclick="submitClaim()" style="width:100%;padding:14px;border-radius:12px;border:none;background:var(--accent);color:#fff;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;letter-spacing:-.01em;">
        Skicka ansökan
      </button>

      <div style="font-size:11px;color:var(--ink-muted);text-align:center;margin-top:12px;line-height:1.5;">
        Bara födelsedatumet sparas (ÅÅÅÅMMDD-****). De fyra sista siffrorna lämnar aldrig din webbläsare, och inget av det visas för andra.
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeClaimModal(); });
}

function closeClaimModal() {
  const overlay = document.getElementById('claim-modal-overlay');
  if (overlay) overlay.remove();
}

let selectedClaimVis = 'private';

function selectClaimVis(val) {
  selectedClaimVis = val;
  ['private','public','sale'].forEach(v => {
    const el = document.getElementById('vo-' + v);
    const radio = document.getElementById('radio-' + v);
    if (!el || !radio) return;
    if (v === val) {
      el.style.borderColor = '#B8233A';
      el.style.background = 'rgba(227,19,44,.03)';
      radio.style.borderColor = '#B8233A';
      radio.style.background = '#B8233A';
      radio.innerHTML = '<div style="width:6px;height:6px;border-radius:50%;background:#fff;"></div>';
    } else {
      el.style.borderColor = 'rgba(17,24,39,.08)';
      el.style.background = '#fff';
      radio.style.borderColor = 'rgba(17,24,39,.18)';
      radio.style.background = 'transparent';
      radio.innerHTML = '';
    }
  });
}

async function submitClaim() {
  const f    = window._claimFastighet;
  const name = document.getElementById('claim-name')?.value.trim();
  const pnr  = document.getElementById('claim-pnr')?.value.trim().replace(/\s/g, "");
  const btn  = document.getElementById('submitClaimBtn');

  if (!f?.pid) { closeClaimModal(); openClaimModal(); return; }
  if (!name) { toast('Skriv ditt fullständiga namn.'); return; }
  const intygar = !!document.getElementById('claim-intyg')?.checked;
  if (!intygar) { toast('Du behöver intyga att du är lagfaren ägare eller delägare.'); return; }
  const bevisFil = document.getElementById('claimBevisFil')?.files?.[0] || null;
  const bevisTyp = document.getElementById('claimBevisTyp')?.value || 'annat';
  if (bevisFil && bevisFil.size > BEVIS_MAX_BYTE) { toast('Filen är för stor. Högst 10 MB.'); return; }
  if (!/^\d{8}-?\d{4}$/.test(pnr || "")) {
    toast('Personnumret ska skrivas ÅÅÅÅMMDD-XXXX.');
    return;
  }

  // Maskeras här, innan något skickas. Servern vägrar ta emot fullt nummer.
  const maskerat = pnr.slice(0, 8) + '-****';

  if (btn) { btn.disabled = true; btn.textContent = 'Skickar…'; }
  const { error } = await sbKlient().rpc('ansok_agarskap', {
    vald_fid: f.pid, fullt_namn: name, pnr: maskerat, syns: selectedClaimVis, intygar,
  });
  if (error) {
    if (btn) { btn.disabled = false; btn.textContent = 'Skicka ansökan'; }
    console.warn('ansok_agarskap:', error.message);
    toast(/[åäöÅÄÖ]/.test(error.message || "") ? error.message : 'Kunde inte skicka ansökan just nu. Försök igen.');
    return;
  }

  let bevisOk = false;
  if (bevisFil) {
    if (btn) btn.textContent = 'Laddar upp dokument…';
    bevisOk = await laddaUppBevis(bevisFil, bevisTyp);
  }
  await hamtaMittAgarskap();
  closeClaimModal();
  toast(bevisFil && !bevisOk
    ? 'Ansökan skickad, men dokumentet kom inte med. Ladda upp det från Min sida.'
    : 'Ansökan skickad! Vi granskar den, oftast inom 24 timmar.');
  if (currentView === "map") { closePanel(); redrawLayer(); addClaimedMarkers(); }
  else render();
}


function renderInterestMessages() {
  const s = loadState();
  const msgs = s.interestMessages || {};
  const names = s.parcelNames || {};
  const allMsgs = [];
  for (const [pid, arr] of Object.entries(msgs)) {
    for (const m of arr) {
      allMsgs.push({ pid, parcel: names[pid] || pid, ...m });
    }
  }
  allMsgs.sort((a,b) => new Date(b.sentAt) - new Date(a.sentAt));

  if (!allMsgs.length) {
    return '<div style="padding:16px 20px;font-size:13px;color:var(--ink-muted);">Inga meddelanden ännu.</div>';
  }

  return allMsgs.map(m => `
    <div style="padding:14px 20px;border-bottom:0.5px solid rgba(17,24,39,.05);display:flex;gap:12px;align-items:flex-start;">
      <div style="width:36px;height:36px;border-radius:9px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        <i class="ti ti-message" style="font-size:16px;color:var(--accent);" aria-hidden="true"></i>
      </div>
      <div style="flex:1;">
        <div style="font-size:12px;font-weight:500;color:var(--accent);margin-bottom:3px;">${m.parcel}</div>
        <div style="font-size:13px;color:var(--ink-soft);line-height:1.5;">&ldquo;${m.message}&rdquo;</div>
        <div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">${new Date(m.sentAt).toLocaleDateString('sv-SE')} · Anonymt</div>
      </div>
    </div>
  `).join('');
}

// =========================
// ADMIN VIEW
// =========================

let adminTab = "overview";

// Godkänn eller avslå en ansökan om ägarskap. Beslutet tas på servern;
// den sökande ser det nästa gång hen öppnar Min sida.
async function decideClaim(id, decision) {
  const a = (ADMIN_AGARSKAP || []).find(x => x.id === id);
  const { data, error } = await sbKlient().rpc("admin_besluta", { aid: id, beslut: decision });
  if (error) { toast("Kunde inte spara beslutet: " + (error.message || "okänt fel")); return; }
  const svar = Array.isArray(data) ? data[0] : data;
  if (svar?.bevis) await raderaBevisfil(svar.bevis);
  if (!svar?.ok) toast("Ansökan var redan granskad.");
  else toast(decision === "verified"
    ? `${a?.beteckning || "Fastigheten"} är nu verifierad för ${a?.namn || "den sökande"}.`
    : `Ansökan om ${a?.beteckning || "fastigheten"} avslogs.`);
  ADMIN_AGARSKAP = null;
  await hamtaAdminAgarskap();
  renderAdmin();
}

// Översikt, konton och meddelanden till adminsidan.
let ADMIN_DATA = null;
let _adminDataPagar = false;
let _adminDataFel = false;
async function hamtaAdminData() {
  try {
    const [o, k, m, inn] = await Promise.all([
      sbKlient().rpc("admin_oversikt"),
      sbKlient().rpc("admin_konton"),
      sbKlient().rpc("admin_meddelanden", { antal: 100 }),
      sbKlient().rpc("admin_innehallsanmalningar"),
    ]);
    if (o.error) throw o.error;
    ADMIN_DATA = {
      oversikt: o.data,
      konton: k.error ? [] : (k.data || []),
      meddelanden: m.error ? [] : (m.data || []),
      innehall: inn.error ? [] : (inn.data || []),
    };
    _adminDataFel = false;
    if (o.data?.filer_att_radera > 0) tomStadko();   // i bakgrunden, ingen omritning
  } catch (e) {
    console.warn("Kunde inte hämta admindata:", e?.message);
    _adminDataFel = true;
    ADMIN_DATA = {};   // visa felet i stället för att hämta om i en loop
  }
}

// Städkön (bostad.sql): bildfiler vars rad försvunnit — avslutat eller
// återkallat ägarskap, borttaget konto, borttagen bild. Admin får radera i
// alla mappar, så kön töms här. Filer som redan är borta räknas som klara.
let _stadkoPagar = false;
async function tomStadko() {
  if (_stadkoPagar || !arAdmin()) return;
  _stadkoPagar = true;
  try {
    const { data, error } = await sbKlient().rpc("admin_filer_att_radera");
    if (error) throw error;
    const filer = (data || []).filter(f => f.forrad === BOSTAD_FORRAD).map(f => f.sokvag);
    if (!filer.length) return;
    const { error: e2 } = await sbKlient().storage.from(BOSTAD_FORRAD).remove(filer);
    if (e2) throw e2;
    const { data: n } = await sbKlient().rpc("admin_filer_raderade", { sokvagar: filer });
    console.info(`[ifound] Städkön: ${n ?? filer.length} bildfiler raderade.`);
  } catch (e) {
    console.warn("Städkön:", e?.message);
  } finally { _stadkoPagar = false; }
}

// Anmält innehåll: avfärda (profilen syns igen) eller ta bort text och bilder.
async function adminHanteraInnehall(id, atgard) {
  if (atgard === "atgardad" && !confirm("Ta bort rubrik, beskrivning och alla bilder i profilen? Ägarskapet ligger kvar.")) return;
  const { data, error } = await sbKlient().rpc("admin_hantera_innehall", { nid: id, atgard });
  if (error) { toast("Kunde inte spara: " + (error.message || "okänt fel")); return; }
  const svar = Array.isArray(data) ? data[0] : data;
  if (svar?.bilder?.length) await sbKlient().storage.from(BOSTAD_FORRAD).remove(svar.bilder).catch(() => {});
  toast(!svar?.ok ? "Anmälan var redan hanterad." : atgard === "atgardad" ? "Innehållet är borttaget." : "Anmälan avfärdad. Profilen syns igen.");
  ADMIN_DATA = null;
  renderAdmin();
}

// Ta bort text eller en bild direkt, från kontorutan.
async function adminTaBortInnehall(uid, aid, vad, bid) {
  if (!confirm(vad === "text" ? "Ta bort rubrik och beskrivning?" : "Ta bort bilden?")) return;
  const { data: fil, error } = await sbKlient().rpc("admin_ta_bort_innehall", { aid, vad, bid: bid || null });
  if (error) { toast("Kunde inte ta bort: " + (error.message || "okänt fel")); return; }
  if (fil) await sbKlient().storage.from(BOSTAD_FORRAD).remove([fil]).catch(() => {});
  toast(vad === "text" ? "Texten är borttagen." : "Bilden är borttagen.");
  ADMIN_DATA = null;
  document.getElementById("admin-anv-overlay")?.remove();
  renderAdmin();
  openAdminAnvandare(uid);
}

// Profilens innehåll som admin ser det, med ta bort-knappar om uid/aid ges.
function adminBostadHtml(a, uid) {
  const bilder = a.bilder || [];
  if (!a.rubrik && !a.beskrivning && !bilder.length) return "";
  const knapp = (onclick, txt) => `<button onclick="${onclick}" style="padding:4px 9px;border-radius:7px;border:0.5px solid var(--clay);background:#fff;color:var(--clay);font-size:11px;cursor:pointer;font-family:var(--font-body);">${txt}</button>`;
  return `
    <div style="margin-top:8px;padding:9px 11px;background:#fff;border:0.5px solid var(--hairline);border-radius:8px;">
      ${a.rubrik ? `<div style="font-weight:500;color:var(--ink);font-size:12.5px;">${escapeHtmlBasic(a.rubrik)}</div>` : ""}
      ${a.beskrivning ? `<div style="color:var(--ink-soft);font-size:12px;line-height:1.55;margin-top:3px;white-space:pre-wrap;word-wrap:break-word;">${escapeHtmlBasic(a.beskrivning)}</div>` : ""}
      ${uid && (a.rubrik || a.beskrivning) ? `<div style="margin-top:6px;">${knapp(`adminTaBortInnehall('${uid}','${a.id}','text')`, "Ta bort texten")}</div>` : ""}
      ${bilder.length ? `
      <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px;">
        ${bilder.map(b => `
          <div style="width:110px;">
            <img src="${bildUrl(b.sokvag)}" alt="" onclick="visaBild('${bildUrl(b.sokvag)}')" style="width:110px;height:82px;object-fit:cover;border-radius:6px;display:block;cursor:zoom-in;" />
            ${uid ? `<div style="margin-top:4px;">${knapp(`adminTaBortInnehall('${uid}','${a.id}','bild','${b.id}')`, "Ta bort")}</div>` : ""}
          </div>`).join("")}
      </div>` : ""}
    </div>`;
}

// --- Ett enskilt konto: se allt, ändra namn, blockera, ta bort -------------
async function openAdminAnvandare(uid) {
  document.getElementById("admin-anv-overlay")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "admin-anv-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(17,24,39,.5);z-index:9000;display:flex;justify-content:center;align-items:flex-start;padding:20px;overflow-y:auto;overscroll-behavior:contain;";
  overlay.innerHTML = `<div style="background:#fff;border-radius:18px;padding:24px;width:100%;max-width:640px;margin:auto 0;font-family:var(--font-body);"><div style="font-size:13px;color:var(--ink-muted);">Hämtar…</div></div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", e => { if (e.target === overlay) overlay.remove(); });

  const { data: k, error } = await sbKlient().rpc("admin_anvandare", { uid });
  if (error || !k) { overlay.firstElementChild.innerHTML = `<div style="color:var(--clay);font-size:13px;">Kunde inte hämta kontot: ${escapeHtmlBasic(error?.message || "")}</div>`; return; }

  const dag = t => t ? new Date(t).toLocaleDateString("sv-SE", { day: "numeric", month: "short", year: "numeric" }) : "—";
  const tid = t => t ? new Date(t).toLocaleString("sv-SE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
  const ar_jag = k.id === KONTO?.id;
  const sektion = (rubrik, lista, rad, tom) => `
    <div style="margin-top:16px;">
      <div style="font-size:12px;font-weight:500;color:var(--ink);margin-bottom:6px;">${rubrik} <span style="color:var(--ink-muted);font-weight:400;">(${lista.length})</span></div>
      ${lista.length ? `<div style="display:flex;flex-direction:column;gap:5px;max-height:220px;overflow-y:auto;">${lista.map(rad).join("")}</div>`
        : `<div style="font-size:12px;color:var(--ink-muted);">${tom}</div>`}
    </div>`;
  const statusText = { verified: "godkänd", pending: "väntar", rejected: "avslagen/avslutad" };

  overlay.firstElementChild.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
      <div>
        <div style="font-family:var(--font-display);font-size:20px;font-weight:500;color:var(--ink);">${escapeHtmlBasic(k.namn || "—")}
          ${k.ar_admin ? `<span style="font-size:10px;background:var(--green-100);color:var(--green-800);border-radius:999px;padding:2px 8px;vertical-align:middle;">admin</span>` : ""}
          ${k.blockerad ? `<span style="font-size:10px;background:var(--clay);color:#fff;border-radius:999px;padding:2px 8px;vertical-align:middle;">blockerad</span>` : ""}
        </div>
        <div style="font-size:12.5px;color:var(--ink-soft);margin-top:3px;">${escapeHtmlBasic(k.email || "")}</div>
        <div style="font-size:11.5px;color:var(--ink-muted);margin-top:3px;">Skapat ${dag(k.skapad)} · senast inloggad ${tid(k.senast_inloggad)}${k.roll && ROLES[k.roll] ? ` · roll: ${ROLES[k.roll].label.toLowerCase()}` : ""}</div>
        ${k.blockerad ? `<div style="font-size:12px;color:var(--clay);margin-top:6px;">Blockerad ${dag(k.blockerad_tid)}${k.blockerad_orsak ? ": " + escapeHtmlBasic(k.blockerad_orsak) : ""}</div>` : ""}
      </div>
      <button id="aaStang" style="width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-2);cursor:pointer;font-size:16px;color:var(--ink-soft);flex-shrink:0;">✕</button>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
      <button id="aaNamn" class="btn-ghost" style="font-size:12px;padding:7px 12px;"><i class="ti ti-pencil"></i> Ändra namn</button>
      ${ar_jag ? "" : k.blockerad
        ? `<button id="aaBlock" class="btn-ghost" style="font-size:12px;padding:7px 12px;"><i class="ti ti-lock-open"></i> Häv blockering</button>`
        : `<button id="aaBlock" style="font-size:12px;padding:7px 12px;border-radius:10px;border:1px solid var(--clay);background:#fff;color:var(--clay);cursor:pointer;font-family:var(--font-body);font-weight:500;"><i class="ti ti-ban"></i> Blockera</button>`}
      ${ar_jag ? "" : `<button id="aaTaBort" style="font-size:12px;padding:7px 12px;border-radius:10px;border:none;background:var(--clay);color:#fff;cursor:pointer;font-family:var(--font-body);font-weight:500;"><i class="ti ti-trash"></i> Ta bort kontot</button>`}
    </div>

    ${sektion("Ägarskap", k.agarskap || [], a => `
      <div style="font-size:12px;padding:7px 10px;background:var(--surface-2);border-radius:8px;">
        <span class="beteckning" style="font-size:11px;color:var(--ink);">${escapeHtmlBasic(a.beteckning)}</span>
        · ${statusText[a.status] || a.status}${a.niva >= 1 ? " · dokument kontrollerat" : ""}
        ${a.hemstatus === "sale" ? " · till salu" : a.hemstatus === "rent" ? " · uthyrning" : ""}
        ${a.onskepris ? ` · önskepris ${Number(a.onskepris).toLocaleString("sv-SE")} kr${a.onskepris_synligt ? "" : " (privat)"}` : ""}
        ${a.oppna_innehallsanmalningar > 0 ? ` · <strong style="color:var(--clay);">innehållet är anmält</strong>` : ""}
        ${adminBostadHtml(a, k.id)}
      </div>`, "Ingen fastighet.")}

    ${sektion("Meddelanden kontot skickat", k.meddelanden || [], m => `
      <div style="font-size:12px;padding:7px 10px;background:var(--surface-2);border-radius:8px;">
        <div style="color:var(--ink-muted);font-size:11px;"><span class="beteckning" style="font-size:10.5px;">${escapeHtmlBasic(m.beteckning || "—")}</span> · ${m.fran === "agare" ? "som ägare" : "som intressent"} · ${tid(m.skapad)}</div>
        <div style="color:var(--ink);margin-top:3px;white-space:pre-wrap;word-wrap:break-word;">${escapeHtmlBasic(m.innehall)}</div>
      </div>`, "Inga meddelanden.")}

    ${sektion("Gillanden", k.gillanden || [], g => `<div style="font-size:12px;"><span class="beteckning" style="font-size:11px;">${escapeHtmlBasic(g.beteckning || "—")}</span> <span style="color:var(--ink-muted);">· ${dag(g.skapad)}</span></div>`, "Inga.")}
    ${sektion("Intressen", k.intressen || [], g => `<div style="font-size:12px;"><span class="beteckning" style="font-size:11px;">${escapeHtmlBasic(g.beteckning || "—")}</span> <span style="color:var(--ink-muted);">· ${dag(g.skapad)}</span></div>`, "Inga.")}
    ${sektion("Bevakade områden", k.bevakningar || [], b => `<div style="font-size:12px;">${escapeHtmlBasic(b.namn)} <span style="color:var(--ink-muted);">· ${dag(b.skapad)}</span></div>`, "Inga.")}
    ${sektion("Anmälningar kontot gjort", k.anmalningar || [], n => `<div style="font-size:12px;">${escapeHtmlBasic(n.status)} · ${dag(n.skapad)}${n.meddelande ? " · " + escapeHtmlBasic(n.meddelande) : ""}</div>`, "Inga.")}
`;

  const efter = async (text) => {
    if (text) toast(text);
    ADMIN_DATA = null; ADMIN_AGARSKAP = null;
    overlay.remove();
    renderAdmin();
    openAdminAnvandare(uid);
  };
  document.getElementById("aaStang").onclick = () => overlay.remove();
  document.getElementById("aaNamn").onclick = async () => {
    const nytt = prompt("Nytt namn för kontot:", k.namn || "");
    if (nytt === null) return;
    const { error } = await sbKlient().rpc("admin_andra_namn", { uid, nytt });
    if (error) { toast("Kunde inte ändra: " + error.message); return; }
    efter("Namnet är ändrat.");
  };
  const blockBtn = document.getElementById("aaBlock");
  if (blockBtn) blockBtn.onclick = async () => {
    let orsak = "";
    if (!k.blockerad) {
      orsak = prompt(`Blockera ${k.email}?\n\nKontot kan inte logga in längre och loggas ut överallt inom en timme. Ägarskapet avslutas, så att ikon och pris försvinner direkt.\n\nSkriv orsaken (sparas som anteckning):`, "");
      if (orsak === null) return;
    } else if (!confirm(`Häva blockeringen av ${k.email}? Kontot kan logga in igen. Ägarskapet kommer inte tillbaka av sig självt — personen får ansöka på nytt.`)) return;
    const { data, error } = await sbKlient().rpc("admin_blockera", { uid, blockera: !k.blockerad, orsak });
    if (error) { toast("Kunde inte: " + error.message); return; }
    const svar = Array.isArray(data) ? data[0] : data;
    for (const f of (svar?.bevis || [])) await raderaBevisfil(f);
    efter(k.blockerad ? "Blockeringen är hävd." : "Kontot är blockerat.");
  };
  const taBort = document.getElementById("aaTaBort");
  if (taBort) taBort.onclick = async () => {
    const svar1 = prompt(`Ta bort kontot ${k.email} helt?\n\nKontot, ägarskapet, gillanden, intressen, områden och samtalen där kontot var intressent försvinner. Det går inte att ångra.\n\nSkriv kontots e-postadress för att bekräfta:`, "");
    if (svar1 === null) return;
    if (svar1.trim().toLowerCase() !== String(k.email || "").toLowerCase()) { toast("E-postadressen stämde inte. Inget togs bort."); return; }
    const { data, error } = await sbKlient().rpc("admin_ta_bort_konto", { uid });
    if (error) { toast("Kunde inte ta bort: " + error.message); return; }
    const svar = Array.isArray(data) ? data[0] : data;
    for (const f of (svar?.bevis || [])) await raderaBevisfil(f);
    toast("Kontot är borttaget.");
    ADMIN_DATA = null; ADMIN_AGARSKAP = null;
    overlay.remove();
    renderAdmin();
  };
}

// Anmälan "det här är mitt hus": avfärda, eller återkalla ägarskapet.
async function adminHanteraAnmalan(id, atgard) {
  if (atgard === "atgardad" && !confirm("Återkalla ägarskapet? Ägaren förlorar kopplingen till fastigheten och dokumentet raderas.")) return;
  const { data, error } = await sbKlient().rpc("admin_hantera_anmalan", { nid: id, atgard });
  if (error) { toast("Kunde inte spara: " + (error.message || "okänt fel")); return; }
  const svar = Array.isArray(data) ? data[0] : data;
  if (svar?.bevis) await raderaBevisfil(svar.bevis);
  toast(!svar?.ok ? "Anmälan var redan hanterad." : atgard === "atgardad" ? "Ägarskapet är återkallat." : "Anmälan avfärdad. Pris och status visas igen.");
  ADMIN_AGARSKAP = null;
  await hamtaAdminAgarskap();
  renderAdmin();
}

// Öppna en sökandes dokument. Länken gäller i fem minuter.
async function adminOppnaBevis(id) {
  const a = (ADMIN_AGARSKAP || []).find(x => x.id === id);
  if (!a?.bevis_sokvag) { toast("Inget dokument uppladdat."); return; }
  const fonster = window.open("", "_blank");
  const { data, error } = await sbKlient().storage.from("agarbevis").createSignedUrl(a.bevis_sokvag, 300);
  if (error || !data?.signedUrl) {
    if (fonster) fonster.close();
    toast("Kunde inte öppna dokumentet: " + (error?.message || "okänt fel"));
    return;
  }
  if (fonster) fonster.location = data.signedUrl; else window.location.href = data.signedUrl;
}

// Dokumentet kontrollerat: nivå 1. Anteckningen sparas, dokumentet raderas.
async function adminKontrollera(id) {
  const a = (ADMIN_AGARSKAP || []).find(x => x.id === id);
  if (!a) return;
  const forslag = a.bevis_typ
    ? `${BEVIS_NAMN[a.bevis_typ] || "Dokument"} — namnet stämmer med lagfaren ägare`
    : "Kontrollerat mot lagfaren ägare i fastighetsregistret";
  const anteckning = prompt(`Hur kontrollerade du ägandet av ${a.beteckning}?\n\nSparas som spår. Dokumentet raderas efteråt.`, forslag);
  if (anteckning === null) return;
  if (!anteckning.trim()) { toast("Skriv hur du kontrollerade ägandet."); return; }
  const { data, error } = await sbKlient().rpc("admin_kontrollera", { aid: id, anteckning });
  if (error) { toast("Kunde inte spara: " + (error.message || "okänt fel")); return; }
  const svar = Array.isArray(data) ? data[0] : data;
  if (svar?.bevis) await raderaBevisfil(svar.bevis);
  toast(svar?.ok ? `${a.beteckning}: dokument kontrollerat. Önskepris och till salu kan nu visas.` : "Ansökan finns inte längre.");
  ADMIN_AGARSKAP = null;
  ADMIN_DATA = null;
  await hamtaAdminAgarskap();
  renderAdmin();
}

function renderAdmin() {
  // Ansökningarna kommer från servern. Första gången ritas sidan med
  // "Hämtar…" och ritas om en gång när svaret kommit.
  if (ADMIN_AGARSKAP === null && !_adminAgarskapFel) {
    hamtaAdminAgarskap().then(() => {
      if (ADMIN_AGARSKAP !== null && arAdmin()) renderAdmin();   // misslyckad hämtning: ingen loop
      else if (_adminAgarskapFel && arAdmin()) renderAdmin();    // visa felet en gång
    });
  }
  const ansokningar = ADMIN_AGARSKAP || [];
  // Översikt, konton och meddelanden kommer från servern (admin.sql).
  // Hämtas en gång; knappen "Uppdatera" hämtar om.
  if (ADMIN_DATA === null && !_adminDataPagar) {
    _adminDataPagar = true;
    hamtaAdminData().then(() => { _adminDataPagar = false; if (ADMIN_DATA !== null && arAdmin()) renderAdmin(); });
  }
  const D = ADMIN_DATA || {};
  const O = D.oversikt || null;
  const fmtDag = (t) => t ? new Date(t).toLocaleDateString("sv-SE", { day: "numeric", month: "short", year: "numeric" }) : "—";
  const fmtTid = (t) => t ? new Date(t).toLocaleString("sv-SE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
  const laddar = `<div style="font-size:13px;color:var(--ink-muted);padding:22px 0;">${_adminDataFel ? "Kunde inte hämta från servern. Ladda om sidan." : "Hämtar…"}</div>`;
  const uppdatera = `<button onclick="ADMIN_DATA=null;ADMIN_AGARSKAP=null;renderAdmin();" class="btn-ghost" style="font-size:12px;padding:6px 12px;"><i class="ti ti-refresh"></i> Uppdatera</button>`;

  const ruta = (lbl, val, sub, varning) => `
    <div style="background:#fff;border:0.5px solid ${varning ? "var(--clay)" : "rgba(17,24,39,.08)"};border-radius:13px;padding:16px 18px;">
      <div style="font-size:11px;color:var(--ink-muted);font-weight:500;">${lbl}</div>
      <div style="font-size:26px;font-weight:500;color:${varning ? "var(--clay)" : "var(--ink)"};margin-top:4px;line-height:1;font-family:var(--font-display);">${val}</div>
      ${sub ? `<div style="font-size:11.5px;color:var(--ink-muted);margin-top:5px;">${sub}</div>` : ""}
    </div>`;

  const overviewHtml = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <div>
        <div style="font-family:var(--font-display);font-size:22px;font-weight:500;color:var(--ink);">Översikt</div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:2px;">Riktiga siffror från servern.</div>
      </div>
      ${uppdatera}
    </div>
    ${!O ? laddar : `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin-bottom:18px;">
      ${ruta("Konton", O.konton, `${O.nya_7d} nya · ${O.aktiva_7d} inloggade senaste 7 dagarna`)}
      ${ruta("Gillanden", O.gillanden, `${O.gillanden_7d} senaste 7 dagarna`)}
      ${ruta("Intressen", O.intressen, "")}
      ${ruta("Meddelanden", O.meddelanden, `${O.samtal} samtal · ${O.meddelanden_7d} senaste 7 dagarna`)}
      ${ruta("Bevakade områden", O.bevakningar, "")}
      ${ruta("Godkända ägare", O.agare, `${O.agare_niva1} med kontrollerat dokument`)}
      ${ruta("Väntande ansökningar", O.vantande, O.vantande ? `<a href="#" onclick="switchAdminTab('claims');return false;" style="color:var(--clay);">Granska</a>` : "", O.vantande > 0)}
      ${ruta("Öppna anmälningar", O.oppna_anmalningar, O.oppna_anmalningar ? `<a href="#" onclick="switchAdminTab('claims');return false;" style="color:var(--clay);">Hantera</a>` : "", O.oppna_anmalningar > 0)}
      ${ruta("Bostadsprofiler", O.profiler ?? 0, "godkända ägare med text eller bilder")}
      ${ruta("Anmält innehåll", O.oppna_innehallsanmalningar ?? 0, O.oppna_innehallsanmalningar ? `<a href="#" onclick="switchAdminTab('claims');return false;" style="color:var(--clay);">Granska</a>` : "", O.oppna_innehallsanmalningar > 0)}
    </div>`}`;

  const konton = D.konton || null;
  const usersHtml = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <div>
        <div style="font-family:var(--font-display);font-size:22px;font-weight:500;color:var(--ink);">Användare</div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:2px;">${konton ? konton.length + " konton · klicka på ett konto för att se och hantera det" : ""}</div>
      </div>
      ${uppdatera}
    </div>
    ${!konton ? laddar : `
    <div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:14px;overflow:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:12.5px;min-width:760px;">
        <thead><tr style="text-align:left;color:var(--ink-muted);font-size:11px;">
          ${["Namn", "E-post", "Skapat", "Senast inloggad", "Fastighet", "Gillar", "Intressen", "Meddelanden", "Områden"].map(h => `<th style="padding:11px 12px;font-weight:500;border-bottom:0.5px solid var(--hairline);">${h}</th>`).join("")}
        </tr></thead>
        <tbody>
          ${konton.map(k => `
            <tr onclick="openAdminAnvandare('${escapeHtmlBasic(k.id)}')" style="border-bottom:0.5px solid var(--hairline);cursor:pointer;${k.blockerad ? "background:#FDF1EE;" : ""}" onmouseover="this.style.background='var(--green-50)'" onmouseout="this.style.background='${k.blockerad ? "#FDF1EE" : ""}'">
              <td style="padding:10px 12px;font-weight:500;color:var(--ink);">${escapeHtmlBasic(k.namn || "—")}${k.ar_admin ? ` <span style="font-size:10px;background:var(--green-100);color:var(--green-800);border-radius:999px;padding:1px 7px;margin-left:4px;">admin</span>` : ""}${k.blockerad ? ` <span style="font-size:10px;background:var(--clay);color:#fff;border-radius:999px;padding:1px 7px;margin-left:4px;">blockerad</span>` : ""}</td>
              <td style="padding:10px 12px;color:var(--ink-soft);">${escapeHtmlBasic(k.email || "")}</td>
              <td style="padding:10px 12px;color:var(--ink-soft);white-space:nowrap;">${fmtDag(k.skapad)}</td>
              <td style="padding:10px 12px;color:var(--ink-soft);white-space:nowrap;">${fmtTid(k.senast_inloggad)}</td>
              <td style="padding:10px 12px;">${k.agarskap_beteckning
                ? `<span class="beteckning" style="font-size:11px;color:var(--ink);">${escapeHtmlBasic(k.agarskap_beteckning)}</span> <span style="font-size:11px;color:${k.agarskap_status === "verified" ? "var(--green-700)" : k.agarskap_status === "pending" ? "var(--honey)" : "var(--clay)"};">${({ verified: "godkänd", pending: "väntar", rejected: "avslagen" })[k.agarskap_status] || ""}</span>`
                : `<span style="color:var(--ink-muted);">—</span>`}</td>
              ${[k.gillanden, k.intressen, k.meddelanden, k.bevakningar].map(n => `<td style="padding:10px 12px;color:var(--ink);font-family:var(--font-data);">${n}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}`;

  const medd = D.meddelanden || null;
  const moderationHtml = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <div>
        <div style="font-family:var(--font-display);font-size:22px;font-weight:500;color:var(--ink);">Meddelanden</div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:2px;">De senaste 100, nyast först.</div>
      </div>
      ${uppdatera}
    </div>
    <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;background:var(--honey-soft);border-radius:10px;padding:10px 13px;margin-bottom:14px;">
      Under testperioden kan ifound läsa meddelanden för att upptäcka bedrägeriförsök. Det står för användarna där de skriver. Läs för att skydda, inte för att följa med.
    </div>
    ${!medd ? laddar : !medd.length ? `<div style="font-size:13px;color:var(--ink-muted);padding:22px 0;">Inga meddelanden ännu.</div>` : `
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${medd.map(m => `
        <div style="background:#fff;border:0.5px solid rgba(17,24,39,.08);border-radius:12px;padding:11px 14px;">
          <div style="display:flex;justify-content:space-between;gap:10px;font-size:11.5px;color:var(--ink-muted);">
            <span><span class="beteckning" style="font-size:11px;color:var(--ink);">${escapeHtmlBasic(m.beteckning || "—")}</span> · ${m.fran === "agare"
              ? `ägaren (${escapeHtmlBasic(m.agare_email || "—")}) → intressent`
              : `${escapeHtmlBasic(m.intressent_email || "")} → ${m.agare_email ? "ägaren" : "ingen ägare än"}`}</span>
            <span style="white-space:nowrap;">${fmtTid(m.skapad)}</span>
          </div>
          <div style="font-size:13px;color:var(--ink);margin-top:5px;line-height:1.55;white-space:pre-wrap;word-wrap:break-word;">${escapeHtmlBasic(m.innehall)}</div>
        </div>`).join("")}
    </div>`}`;

  // Ägaranspråk. Innan BankID finns är detta den manuella verifieringen —
  // claimStatus sattes tidigare till 'pending' utan att något kunde godkänna den.
  const oppnaAnm = (ADMIN_ANMALNINGAR || []).filter(n => n.status === "oppen");
  const anmalningarHtml = oppnaAnm.length ? `
    <div class="card" style="margin-bottom:14px;border:1.5px solid var(--clay);">
      <div class="card-title" style="color:var(--clay);">Anmälningar — "det här är mitt hus" (${oppnaAnm.length})</div>
      <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;margin-bottom:14px;">
        Pris och status är dolda för besökare tills du hanterat anmälan. Kontrollera lagfaren ägare innan du bestämmer dig.
      </div>
      ${oppnaAnm.map(n => `
        <div style="border:1px solid var(--hairline);border-radius:12px;padding:13px 15px;margin-bottom:9px;">
          <div class="beteckning" style="font-size:13px;color:var(--ink);">${escapeHtmlBasic(n.beteckning || n.fastighet_id)}</div>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Anmäld av ${escapeHtmlBasic(n.anmalare_email || "")} · ägare enligt ifound: ${escapeHtmlBasic(n.agare_email || "—")} · ${new Date(n.skapad).toLocaleDateString("sv-SE")}</div>
          ${n.meddelande ? `<div style="font-size:12.5px;color:var(--ink);margin-top:8px;padding:8px 11px;background:var(--surface-2);border-radius:8px;line-height:1.55;">${escapeHtmlBasic(n.meddelande)}</div>` : ""}
          <div style="display:flex;gap:7px;margin-top:10px;flex-wrap:wrap;">
            <button onclick="adminHanteraAnmalan('${n.id}','avfardad')" style="padding:7px 12px;border-radius:9px;border:0.5px solid var(--hairline);background:var(--surface);font-size:12.5px;cursor:pointer;font-family:var(--font-body);">Avfärda — ägaren stämmer</button>
            <button onclick="adminHanteraAnmalan('${n.id}','atgardad')" style="padding:7px 12px;border-radius:9px;border:none;background:var(--clay);color:#fff;font-size:12.5px;font-weight:500;cursor:pointer;font-family:var(--font-body);">Återkalla ägarskapet</button>
          </div>
        </div>`).join("")}
    </div>` : "";
  const oppnaInnehall = (D.innehall || []).filter(n => n.status === "oppen");
  const innehallHtml = oppnaInnehall.length ? `
    <div class="card" style="margin-bottom:14px;border:1.5px solid var(--clay);">
      <div class="card-title" style="color:var(--clay);">Anmält innehåll — text och bilder (${oppnaInnehall.length})</div>
      <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;margin-bottom:14px;">
        Profilen är dold för besökare tills du hanterat anmälan. Avfärda om innehållet är okej; annars tas text och bilder bort (ägarskapet ligger kvar).
      </div>
      ${oppnaInnehall.map(n => `
        <div style="border:1px solid var(--hairline);border-radius:12px;padding:13px 15px;margin-bottom:9px;">
          <div class="beteckning" style="font-size:13px;color:var(--ink);">${escapeHtmlBasic(n.beteckning || n.fastighet_id)}</div>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Anmäld av ${escapeHtmlBasic(n.anmalare_email || "")} · ägare: <a href="#" onclick="openAdminAnvandare('${escapeHtmlBasic(n.agare_id)}');return false;" style="color:var(--ink-soft);">${escapeHtmlBasic(n.agare_email || "—")}</a> · ${new Date(n.skapad).toLocaleDateString("sv-SE")}</div>
          ${n.meddelande ? `<div style="font-size:12.5px;color:var(--ink);margin-top:8px;padding:8px 11px;background:var(--surface-2);border-radius:8px;line-height:1.55;">${escapeHtmlBasic(n.meddelande)}</div>` : ""}
          ${adminBostadHtml({ rubrik: n.rubrik, beskrivning: n.beskrivning, bilder: n.bilder })}
          <div style="display:flex;gap:7px;margin-top:10px;flex-wrap:wrap;">
            <button onclick="adminHanteraInnehall('${n.id}','avfardad')" style="padding:7px 12px;border-radius:9px;border:0.5px solid var(--hairline);background:var(--surface);font-size:12.5px;cursor:pointer;font-family:var(--font-body);">Avfärda — innehållet är okej</button>
            <button onclick="adminHanteraInnehall('${n.id}','atgardad')" style="padding:7px 12px;border-radius:9px;border:none;background:var(--clay);color:#fff;font-size:12.5px;font-weight:500;cursor:pointer;font-family:var(--font-body);">Ta bort text och bilder</button>
          </div>
        </div>`).join("")}
    </div>` : "";
  const claimsHtml = anmalningarHtml + innehallHtml + `
    <div class="card">
      <div class="card-title">Ägaranspråk att granska</div>
      <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.65;margin-bottom:16px;">
        Manuell verifiering tills BankID är på plats. Kontrollera att personen står som lagfaren ägare
        till fastigheten innan du godkänner — det är den enda spärren mot att någon claimar ett hus de inte äger.
      </div>
      ${ADMIN_AGARSKAP === null
        ? `<div style="font-size:13px;color:var(--ink-muted);padding:22px 0;text-align:center;">${_adminAgarskapFel ? "Kunde inte hämta ansökningarna. Ladda om sidan." : "Hämtar…"}</div>`
        : ansokningar.length ? ansokningar.map(a => {
        const c = { prop: escapeHtmlBasic(a.beteckning), name: escapeHtmlBasic(a.namn), pnr: escapeHtmlBasic(a.pnr_maskerat),
                    visibility: ({ private: "Privat", public: "Synlig", sale: "Till salu/uthyrning" })[a.synlighet] || a.synlighet,
                    submittedAt: a.skapad, status: a.status };
        const u = { email: escapeHtmlBasic(a.email || "") };
        const done = c.status && c.status !== "pending";
        return `
        <div style="border:1px solid var(--hairline);border-radius:13px;padding:15px 16px;margin-bottom:10px;background:${done ? "var(--surface-2)" : "var(--surface)"};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
            <div>
              <div style="font-family:var(--font-data);font-size:13px;font-weight:500;letter-spacing:.04em;color:var(--ink);">${c.prop}</div>
              <div style="font-size:13px;color:var(--ink);margin-top:5px;font-weight:500;">${c.name}</div>
              <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${c.pnr} · ${u.email}</div>
              <div style="font-size:11.5px;color:var(--ink-muted);margin-top:5px;">
                Synlighet: ${c.visibility || "—"} · Inskickad ${new Date(c.submittedAt).toLocaleDateString("sv-SE")}${a.intygat ? " · har intygat ägande" : ""}
              </div>
              <div style="font-size:11.5px;margin-top:6px;color:${a.niva >= 1 ? "var(--green-700)" : "var(--ink-soft)"};">
                ${a.niva >= 1
                  ? `<i class="ti ti-shield-check"></i> Dokument kontrollerat ${a.kontrollerad ? new Date(a.kontrollerad).toLocaleDateString("sv-SE") : ""}: ${escapeHtmlBasic(a.kontroll || "")}`
                  : a.bevis_sokvag
                  ? `<i class="ti ti-file-text"></i> ${escapeHtmlBasic(BEVIS_NAMN[a.bevis_typ] || "Dokument")} uppladdat`
                  : `<i class="ti ti-file-off"></i> Inget dokument uppladdat`}
                ${a.oppna_anmalningar > 0 ? ` · <strong style="color:var(--clay);">${a.oppna_anmalningar} öppen anmälan</strong>` : ""}
              </div>
            </div>
            <div style="display:flex;gap:7px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
              ${a.bevis_sokvag ? `<button onclick="adminOppnaBevis('${a.id}')" style="padding:8px 12px;border-radius:9px;border:0.5px solid var(--hairline);background:var(--surface);color:var(--ink);font-size:12.5px;font-weight:500;cursor:pointer;font-family:var(--font-body);"><i class="ti ti-eye"></i> Öppna dokument</button>` : ""}
              ${a.status !== "rejected" && a.niva < 1 ? `<button onclick="adminKontrollera('${a.id}')" style="padding:8px 12px;border-radius:9px;border:0.5px solid var(--green-600);background:var(--green-50);color:var(--green-800);font-size:12.5px;font-weight:500;cursor:pointer;font-family:var(--font-body);"><i class="ti ti-shield-check"></i> Dokument kontrollerat</button>` : ""}
              ${done
                ? `<span style="font-size:11.5px;font-weight:500;padding:6px 12px;border-radius:999px;background:${c.status === "verified" ? "var(--green-100)" : "#FDE7E3"};color:${c.status === "verified" ? "var(--green-800)" : "#9B3A22"};">
                     ${c.status === "verified" ? "Godkänd" : "Avslagen"}
                   </span>`
                : `<button onclick="decideClaim('${a.id}','verified')" style="padding:8px 14px;border-radius:9px;border:none;background:var(--green-600);color:#fff;font-size:12.5px;font-weight:500;cursor:pointer;font-family:var(--font-body);">Godkänn</button>
                   <button onclick="decideClaim('${a.id}','rejected')" style="padding:8px 14px;border-radius:9px;border:0.5px solid var(--hairline);background:transparent;color:var(--ink-soft);font-size:12.5px;font-weight:500;cursor:pointer;font-family:var(--font-body);">Avslå</button>`}
            </div>
          </div>
        </div>`;
      }).join("") : `<div style="font-size:13px;color:var(--ink-muted);padding:22px 0;text-align:center;">Inga ansökningar ännu.</div>`}
    </div>`;

  // Fastigheter, Insikter och Premium är borttagna 19 okt — de visade bara
  // påhittade data. De kommer tillbaka när det finns riktiga att visa.
  const tabs = [
    { id:"overview",    label:"Översikt",       icon:"ti-layout-dashboard" },
    { id:"claims",      label:"Ägaranspråk",    icon:"ti-id-badge-2" },
    { id:"users",       label:"Användare",      icon:"ti-users" },
    { id:"moderation",  label:"Meddelanden",    icon:"ti-messages" },
  ];
  if (!tabs.some(t => t.id === adminTab)) adminTab = "overview";
  const _att = (O?.vantande || 0) + (O?.oppna_anmalningar || 0) + (O?.oppna_innehallsanmalningar || 0);
  const tabContent = { overview:overviewHtml, claims:claimsHtml, users:usersHtml, moderation:moderationHtml };

  app.innerHTML = `
    <div style="min-height:100vh;background:var(--page-bg);">
      <nav style="height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:var(--ink);border-bottom:0.5px solid rgba(255,255,255,.08);position:sticky;top:0;z-index:50;">
        <div style="display:flex;align-items:center;gap:10px;">
          <svg width="18" height="23" viewBox="0 0 64 78" fill="none" aria-hidden="true"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
          <span style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:#fff;font-family:var(--font-body);">i<em style="font-style:normal;color:var(--accent);">found</em></span>
          <span style="font-size:10px;font-weight:500;background:rgba(227,19,44,.25);color:var(--accent);border-radius:999px;padding:3px 9px;letter-spacing:.08em;">ADMIN</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:12px;color:rgba(255,255,255,.4);">${escapeHtmlBasic(KONTO?.email || "")}</span>
          <button onclick="clearSession();navigate('welcome');" style="font-size:12px;color:rgba(255,255,255,.5);background:transparent;border:none;cursor:pointer;font-family:var(--font-body);padding:6px 12px;border-radius:8px;border:0.5px solid rgba(255,255,255,.12);">Logga ut</button>
        </div>
      </nav>

      <div style="display:flex;">
        <!-- Sidebar -->
        <div style="width:200px;min-height:calc(100vh - 56px);background:#fff;border-right:0.5px solid rgba(17,24,39,.08);padding:16px 10px;flex-shrink:0;">
          ${tabs.map(t=>`
            <button id="tab-${t.id}" onclick="switchAdminTab('${t.id}')"
              style="width:100%;display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:9px;border:none;background:${adminTab===t.id?'#FDECEA':'transparent'};color:${adminTab===t.id?'#B8233A':'#6B7280'};font-size:13px;font-weight:${adminTab===t.id?'600':'500'};cursor:pointer;font-family:var(--font-body);margin-bottom:2px;text-align:left;">
              <i class="ti ${t.icon}" style="font-size:17px;" aria-hidden="true"></i>
              ${t.label}
              ${t.id==='claims' && _att ? `<span style="margin-left:auto;font-size:10px;font-weight:500;background:#FEF2F2;color:#dc2626;border-radius:999px;padding:1px 6px;">${_att}</span>` : ''}
            </button>
          `).join('')}
        </div>

        <!-- Content -->
        <div style="flex:1;padding:24px;min-width:0;" id="admin-content">
          ${tabContent[adminTab]}
        </div>
      </div>
    </div>
  `;

  window._adminTabContent = tabContent;
}

function switchAdminTab(tab) {
  adminTab = tab;
  const content = window._adminTabContent;
  if (!content) { renderAdmin(); return; }
  document.getElementById('admin-content').innerHTML = content[tab];
  document.querySelectorAll('[id^="tab-"]').forEach(btn => {
    const id = btn.id.replace('tab-','');
    btn.style.background = id === tab ? '#FDECEA' : 'transparent';
    btn.style.color = id === tab ? '#B8233A' : '#6B7280';
    btn.style.fontWeight = id === tab ? '600' : '500';
  });
}

function adminToast(msg) {
  toast(msg);
}






// =========================
// MÄKLARPORTAL
// =========================

const MOCK_BROKER_ACCOUNTS = {
  "maklare@fastighetsbyran.se": { password: "demo2025", name: "Anna Lindqvist", firm: "Fastighetsbyrån AB", logo: "FA", verified: true },
  "erik@stadsmäklarna.se":      { password: "demo2025", name: "Erik Strand",     firm: "Stadsmäklarna",    logo: "SM", verified: true },
};

const MOCK_BROKER_LISTINGS = [
  { id: "b1", address: "Pålsjövägen 12", area: "Pålsjö", type: "Villa", sqm: 185, rooms: 5, price: "4 750 000 kr", status: "active", likes: 31, interested: 8, views: 142, messages: 3, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=70" },
  { id: "b2", address: "Kungsörsgatan 7", area: "Söder",  type: "Lägenhet", sqm: 78, rooms: 3, price: "2 100 000 kr", status: "active", likes: 19, interested: 5, views: 88,  messages: 1, img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=70" },
  { id: "b3", address: "Larödsvägen 44", area: "Laröd",  type: "Gård", sqm: 320, rooms: 7, price: "6 900 000 kr", status: "active", likes: 44, interested: 12, views: 201, messages: 5, img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=70" },
  { id: "b4", address: "Fredriksdalsgatan 3", area: "Fredriksdal", type: "Villa", sqm: 210, rooms: 6, price: "5 200 000 kr", status: "draft", likes: 0, interested: 0, views: 0, messages: 0, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=70" },
];

function isBroker() {
  const s = loadSession();
  return MAKLARDEMO_PA && !!MOCK_BROKER_ACCOUNTS[s?.email];
}

function getBroker() {
  const s = loadSession();
  if (!s?.email) return null;
  // Check mock accounts first
  if (MOCK_BROKER_ACCOUNTS[s.email]) return MOCK_BROKER_ACCOUNTS[s.email];
  // Check registered brokers
  const users = loadUsers();
  const u = users[s.email];
  if (u?.isBroker) return u;
  return null;
}


function switchBrokerTab(tab) {
  const isLogin = tab === 'login';
  const tLogin = document.getElementById('bTabLogin');
  const tReg   = document.getElementById('bTabReg');
  const fLogin = document.getElementById('bLoginForm');
  const fReg   = document.getElementById('bRegForm');
  if (!tLogin) return;
  tLogin.style.background = isLogin  ? '#B8233A' : 'transparent';
  tLogin.style.color      = isLogin  ? '#fff' : 'rgba(255,255,255,.5)';
  tLogin.style.fontWeight = isLogin  ? '600' : '500';
  tReg.style.background   = !isLogin ? '#B8233A' : 'transparent';
  tReg.style.color        = !isLogin ? '#fff' : 'rgba(255,255,255,.5)';
  tReg.style.fontWeight   = !isLogin ? '600' : '500';
  fLogin.style.display    = isLogin  ? 'flex' : 'none';
  fReg.style.display      = !isLogin ? 'flex' : 'none';
}

function renderBrokerWelcome() {
  app.innerHTML = `
    <div style="min-height:100vh;background:#0F1117;font-family:var(--font-body);display:flex;flex-direction:column;">
      <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:24px;">
        <div style="width:100%;max-width:400px;">
          <div style="text-align:center;margin-bottom:32px;">
            <div style="display:inline-flex;align-items:center;gap:9px;margin-bottom:20px;">
              <svg width="22" height="27" viewBox="0 0 64 78" fill="none"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
              <span style="font-size:22px;font-weight:500;letter-spacing:-.02em;color:#fff;">i<em style="font-style:normal;color:var(--accent);">found</em></span>
            </div>
            <div style="display:inline-flex;align-items:center;gap:6px;background:rgba(227,19,44,.15);border:1px solid rgba(227,19,44,.3);color:var(--accent);border-radius:999px;padding:4px 12px;font-size:11px;font-weight:500;letter-spacing:.06em;margin-bottom:16px;">
              <i class="ti ti-building" style="font-size:12px;" aria-hidden="true"></i> MÄKLARPORTAL
            </div>
            <div style="font-size:24px;font-weight:500;letter-spacing:-.02em;color:#fff;margin-bottom:8px;">Logga in</div>
            <div style="font-size:13px;color:rgba(255,255,255,.4);">Hantera dina objekt och leads</div>
          </div>

          <!-- Tab switcher -->
          <div style="display:flex;background:rgba(255,255,255,.06);border-radius:10px;padding:3px;margin-bottom:16px;">
            <button id="bTabLogin" onclick="switchBrokerTab('login')" style="flex:1;padding:8px;border-radius:8px;border:none;background:var(--accent);color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:var(--font-body);">Logga in</button>
            <button id="bTabReg"   onclick="switchBrokerTab('reg')"   style="flex:1;padding:8px;border-radius:8px;border:none;background:transparent;color:rgba(255,255,255,.5);font-size:13px;font-weight:500;cursor:pointer;font-family:var(--font-body);">Skapa konto</button>
          </div>

          <!-- Login form -->
          <div id="bLoginForm" style="display:flex;flex-direction:column;gap:14px;">
            <div>
              <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.4);margin-bottom:6px;">E-post</label>
              <input id="brokerEmail" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.12);border-radius:9px;padding:10px 13px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="din@maklarfirma.se" />
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.4);margin-bottom:6px;">Lösenord</label>
              <input id="brokerPass" type="password" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.12);border-radius:9px;padding:10px 13px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="••••••••" />
            </div>
            <button id="brokerLoginBtn" style="width:100%;padding:13px;border-radius:11px;border:none;background:var(--accent);color:#fff;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
              Logga in
            </button>
            <div style="font-size:11px;color:rgba(255,255,255,.25);text-align:center;">Demo: maklare@fastighetsbyran.se / demo2025</div>
          </div>

          <!-- Register form -->
          <div id="bRegForm" style="display:none;flex-direction:column;gap:14px;">
            <div>
              <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.4);margin-bottom:6px;">Namn</label>
              <input id="bRegName" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.12);border-radius:9px;padding:10px 13px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="Anna Lindqvist" />
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.4);margin-bottom:6px;">Mäklarfirma</label>
              <input id="bRegFirm" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.12);border-radius:9px;padding:10px 13px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="Fastighetsbyrån AB" />
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.4);margin-bottom:6px;">E-post</label>
              <input id="bRegEmail" type="email" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.12);border-radius:9px;padding:10px 13px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="anna@maklarfirma.se" />
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.4);margin-bottom:6px;">Lösenord</label>
              <input id="bRegPass" type="password" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.12);border-radius:9px;padding:10px 13px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="Min 6 tecken" />
            </div>
            <button id="brokerRegBtn" style="width:100%;padding:13px;border-radius:11px;border:none;background:var(--accent);color:#fff;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
              Skapa mäklarkonto
            </button>
            <div style="font-size:11px;color:rgba(255,255,255,.25);text-align:center;">Kontot aktiveras inom 24h efter verifiering.</div>
          </div>

          <div style="text-align:center;margin-top:20px;">
            <button onclick="navigate('welcome')" style="background:transparent;border:none;color:rgba(255,255,255,.35);font-size:12px;cursor:pointer;font-family:var(--font-body);">
              Tillbaka till ifound.se
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("brokerLoginBtn").onclick = () => {
    const email = document.getElementById("brokerEmail").value.trim().toLowerCase();
    const pass  = document.getElementById("brokerPass").value;
    const broker = MOCK_BROKER_ACCOUNTS[email];
    // Also check registered brokers in users store
    const users = loadUsers();
    const registeredBroker = users[email];
    if (broker && broker.password === pass) {
      saveSession({ email, isBroker: true });
      navigate("broker");
    } else if (registeredBroker?.isBroker && registeredBroker.password === pass) {
      saveSession({ email, isBroker: true });
      navigate("broker");
    } else {
      toast("Fel e-post eller lösenord.");
    }
  };

  document.getElementById("brokerRegBtn").onclick = () => {
    const name  = document.getElementById("bRegName").value.trim();
    const firm  = document.getElementById("bRegFirm").value.trim();
    const email = document.getElementById("bRegEmail").value.trim().toLowerCase();
    const pass  = document.getElementById("bRegPass").value;
    if (!name || !firm || !email.includes("@") || pass.length < 6) {
      toast("Fyll i alla fält korrekt (lösenord min 6 tecken).");
      return;
    }
    const users = loadUsers();
    if (users[email] || MOCK_BROKER_ACCOUNTS[email]) {
      toast("Det finns redan ett konto på den e-posten.");
      return;
    }
    users[email] = {
      name, email, password: pass,
      firm, logo: name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(),
      isBroker: true, verified: false,
    };
    saveUsers(users);
    saveSession({ email, isBroker: true });
    toast("Konto skapat — välkommen " + name + "!");
    navigate("broker");
  };
}

function renderBrokerDashboard() {
  const broker = getBroker();
  if (!broker) { navigate("brokerWelcome"); return; }

  const active = MOCK_BROKER_LISTINGS.filter(l => l.status === "active");
  const drafts = MOCK_BROKER_LISTINGS.filter(l => l.status === "draft");
  const totalLikes = MOCK_BROKER_LISTINGS.reduce((a,l) => a + l.likes, 0);
  const totalInterested = MOCK_BROKER_LISTINGS.reduce((a,l) => a + l.interested, 0);
  const totalMessages = MOCK_BROKER_LISTINGS.reduce((a,l) => a + l.messages, 0);

  app.innerHTML = `
    <div style="min-height:100vh;background:#0F1117;font-family:var(--font-body);">
      <nav style="height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:rgba(255,255,255,.03);border-bottom:0.5px solid rgba(255,255,255,.08);position:sticky;top:0;z-index:50;">
        <div style="display:flex;align-items:center;gap:10px;">
          <svg width="18" height="23" viewBox="0 0 64 78" fill="none" aria-hidden="true"><path d="M32 4C18 4 8 15 8 28C8 46 32 74 32 74S56 46 56 28C56 15 46 4 32 4Z" fill="#B8233A"/><polygon points="16,32 32,18 48,32" fill="white" opacity=".95"/><rect x="20" y="32" width="24" height="17" rx="1.5" fill="white" opacity=".95"/><rect x="27" y="37" width="10" height="12" rx="1" fill="#B8233A"/></svg>
          <span style="font-size:18px;font-weight:500;letter-spacing:-.02em;color:#fff;">i<em style="font-style:normal;color:var(--accent);">found</em></span>
          <span style="font-size:10px;font-weight:500;background:rgba(227,19,44,.2);color:var(--accent);border-radius:999px;padding:3px 9px;letter-spacing:.08em;">MÄKLARE</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <button onclick="navigate('feed')" style="font-size:12px;color:rgba(255,255,255,.45);background:transparent;border:none;cursor:pointer;font-family:var(--font-body);display:flex;align-items:center;gap:5px;">
            <i class="ti ti-layout-grid" style="font-size:14px;" aria-hidden="true"></i> Utforska
          </button>
          <button onclick="navigate('map')" style="font-size:12px;color:rgba(255,255,255,.45);background:transparent;border:none;cursor:pointer;font-family:var(--font-body);display:flex;align-items:center;gap:5px;">
            <i class="ti ti-map-2" style="font-size:14px;" aria-hidden="true"></i> Karta
          </button>
          <div style="width:1px;height:20px;background:rgba(255,255,255,.1);"></div>
          <div style="width:32px;height:32px;border-radius:50%;background:rgba(227,19,44,.2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;color:var(--accent);">${broker.logo}</div>
          <button onclick="clearSession();navigate('brokerWelcome');" style="font-size:12px;color:rgba(255,255,255,.35);background:transparent;border:none;cursor:pointer;font-family:var(--font-body);">Logga ut</button>
        </div>
      </nav>

      <div style="max-width:900px;margin:0 auto;padding:28px 20px 60px;">

        <div style="margin-bottom:28px;">
          <div style="font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:6px;">Välkommen</div>
          <div style="font-size:26px;font-weight:500;letter-spacing:-.02em;color:#fff;">${broker.name}</div>
          <div style="font-size:13px;color:rgba(255,255,255,.4);margin-top:3px;">${broker.firm}</div>
        </div>

        <!-- Stats -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:28px;">
          ${[
            { num: active.length, lbl: "Aktiva objekt", icon: "ti-home-check" },
            { num: totalLikes,     lbl: "Totalt gillar",  icon: "ti-heart" },
            { num: totalInterested, lbl: "Intressenter",  icon: "ti-star" },
            { num: totalMessages,  lbl: "Meddelanden",    icon: "ti-message" },
          ].map(s => `
            <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:16px;">
              <div style="width:36px;height:36px;border-radius:9px;background:rgba(227,19,44,.15);display:flex;align-items:center;justify-content:center;margin-bottom:10px;">
                <i class="ti ${s.icon}" style="font-size:17px;color:var(--accent);" aria-hidden="true"></i>
              </div>
              <div style="font-size:26px;font-weight:500;letter-spacing:-.02em;color:#fff;line-height:1;">${s.num}</div>
              <div style="font-size:11px;color:rgba(255,255,255,.35);margin-top:4px;">${s.lbl}</div>
            </div>
          `).join('')}
        </div>

        <!-- Listings header -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <div style="font-size:16px;font-weight:500;letter-spacing:-.02em;color:#fff;">Mina objekt</div>
          <button id="addListingBtn" style="display:flex;align-items:center;gap:7px;background:var(--accent);color:#fff;border:none;border-radius:9px;padding:8px 16px;font-size:12px;font-weight:500;font-family:var(--font-body);cursor:pointer;">
            <i class="ti ti-plus" aria-hidden="true"></i> Lägg till objekt
          </button>
        </div>

        <!-- Listings -->
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:28px;">
          ${MOCK_BROKER_LISTINGS.map(l => `
            <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:16px;display:flex;gap:16px;align-items:center;">
              <img src="${l.img}" style="width:72px;height:72px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                  <div style="font-size:14px;font-weight:500;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.address}</div>
                  <span style="font-size:10px;font-weight:500;padding:2px 8px;border-radius:999px;flex-shrink:0;${l.status === 'active' ? 'background:rgba(22,163,74,.15);color:#4ade80;' : 'background:rgba(255,255,255,.08);color:rgba(255,255,255,.4);'}">${l.status === 'active' ? 'Aktiv' : 'Utkast'}</span>
                </div>
                <div style="font-size:12px;color:rgba(255,255,255,.35);margin-bottom:8px;">${l.area} · ${l.type} · ${l.sqm} kvm · ${l.price}</div>
                <div style="display:flex;gap:14px;">
                  <span style="font-size:11px;color:rgba(255,255,255,.35);display:flex;align-items:center;gap:4px;"><i class="ti ti-heart" style="font-size:12px;" aria-hidden="true"></i> ${l.likes}</span>
                  <span style="font-size:11px;color:rgba(255,255,255,.35);display:flex;align-items:center;gap:4px;"><i class="ti ti-star" style="font-size:12px;" aria-hidden="true"></i> ${l.interested}</span>
                  <span style="font-size:11px;color:rgba(255,255,255,.35);display:flex;align-items:center;gap:4px;"><i class="ti ti-eye" style="font-size:12px;" aria-hidden="true"></i> ${l.views}</span>
                  ${l.messages ? `<span style="font-size:11px;color:var(--accent);display:flex;align-items:center;gap:4px;font-weight:500;"><i class="ti ti-message" style="font-size:12px;" aria-hidden="true"></i> ${l.messages} nya</span>` : ''}
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
                <button onclick="brokerViewMessages('${l.id}')" style="padding:7px 14px;border-radius:8px;border:0.5px solid rgba(255,255,255,.12);background:transparent;font-size:12px;font-weight:500;color:#fff;cursor:pointer;font-family:var(--font-body);white-space:nowrap;">Se detaljer</button>
                <button onclick="brokerEditListing('${l.id}')" style="padding:7px 14px;border-radius:8px;border:0.5px solid rgba(255,255,255,.08);background:transparent;font-size:12px;color:rgba(255,255,255,.4);cursor:pointer;font-family:var(--font-body);white-space:nowrap;">Redigera</button>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Messages inbox -->
        <div style="font-size:16px;font-weight:500;letter-spacing:-.02em;color:#fff;margin-bottom:16px;">Senaste meddelanden</div>
        <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;overflow:hidden;">
          ${[
            { obj:"Laröd 44", msg:"Hej! Vi är mycket intresserade av fastigheten. Är det möjligt att boka en visning?", time:"Idag 09:14" },
            { obj:"Laröd 44", msg:"Vilken är lägsta accepterade bud? Vi är en familj på 4 som söker större boende.", time:"Igår 18:32" },
            { obj:"Pålsjövägen 12", msg:"Finns det möjlighet till en privat visning denna vecka?", time:"Igår 11:05" },
            { obj:"Kungsörsgatan 7", msg:"Är taket nytt? Vi är intresserade men vill veta mer om renoveringsbehovet.", time:"2 dagar sedan" },
          ].map((m,i,arr) => `
            <div style="display:flex;gap:14px;padding:14px 18px;border-bottom:${i<arr.length-1?'0.5px solid rgba(255,255,255,.06)':'none'};">
              <div style="width:36px;height:36px;border-radius:50%;background:rgba(227,19,44,.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="ti ti-user" style="font-size:16px;color:var(--accent);" aria-hidden="true"></i>
              </div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:12px;font-weight:500;color:var(--accent);margin-bottom:3px;">${m.obj}</div>
                <div style="font-size:13px;color:rgba(255,255,255,.65);line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">"${m.msg}"</div>
                <div style="font-size:11px;color:rgba(255,255,255,.25);margin-top:4px;">${m.time} · Anonymt</div>
              </div>
              <button onclick="toast('Svara — kommer snart!')" style="padding:6px 12px;border-radius:8px;border:0.5px solid rgba(255,255,255,.12);background:transparent;font-size:11px;font-weight:500;color:rgba(255,255,255,.5);cursor:pointer;font-family:var(--font-body);flex-shrink:0;align-self:center;">Svara</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById("addListingBtn").onclick = () => navigate("brokerAddListing");
}

function renderBrokerAddListing() {
  const broker = getBroker();
  if (!broker) { navigate("brokerWelcome"); return; }

  app.innerHTML = `
    <div style="min-height:100vh;background:#0F1117;font-family:var(--font-body);">
      <nav style="height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:rgba(255,255,255,.03);border-bottom:0.5px solid rgba(255,255,255,.08);position:sticky;top:0;z-index:50;">
        <button onclick="navigate('broker')" style="display:flex;align-items:center;gap:7px;background:transparent;border:none;color:rgba(255,255,255,.5);font-size:13px;cursor:pointer;font-family:var(--font-body);">
          <i class="ti ti-arrow-left" aria-hidden="true"></i> Tillbaka
        </button>
        <div style="font-size:14px;font-weight:500;color:#fff;">Lägg till objekt</div>
        <div style="width:60px;"></div>
      </nav>

      <div style="max-width:620px;margin:0 auto;padding:32px 20px 80px;">
        <div style="font-size:22px;font-weight:500;letter-spacing:-.02em;color:#fff;margin-bottom:4px;">Nytt objekt</div>
        <div style="font-size:13px;color:rgba(255,255,255,.4);margin-bottom:28px;">Fyll i uppgifterna nedan. Du kan redigera när som helst.</div>

        <div style="display:flex;flex-direction:column;gap:16px;">

          <!-- Bilder -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:4px;">Bilder</div>
            <div style="font-size:12px;color:rgba(255,255,255,.35);margin-bottom:14px;">Första bilden blir huvudbild. Max 20 bilder.</div>
            <div id="imagePreview" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px;">
              ${["https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=200&q=60",
                 "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&q=60",
                 "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&q=60"].map((src,i) => `
                <div style="position:relative;border-radius:8px;overflow:hidden;aspect-ratio:1;">
                  <img src="${src}" style="width:100%;height:100%;object-fit:cover;" />
                  ${i===0?'<div style="position:absolute;bottom:4px;left:4px;background:rgba(0,0,0,.6);color:#fff;font-size:9px;font-weight:500;padding:2px 6px;border-radius:4px;">HUVUDBILD</div>':''}
                </div>
              `).join('')}
              <label style="border:1.5px dashed rgba(255,255,255,.15);border-radius:8px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;gap:4px;">
                <i class="ti ti-plus" style="font-size:20px;color:rgba(255,255,255,.3);" aria-hidden="true"></i>
                <span style="font-size:10px;color:rgba(255,255,255,.3);">Lägg till</span>
                <input type="file" accept="image/*" multiple style="display:none;" />
              </label>
            </div>
          </div>

          <!-- Fastighetsuppgifter -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:14px;">Fastighetsuppgifter</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              ${[
                {lbl:"Adress", ph:"Storgatan 12", full:true},
                {lbl:"Område/stadsdel", ph:"Pålsjö", full:true},
                {lbl:"Bostadstyp", ph:"Villa"},
                {lbl:"Upplåtelseform", ph:"Äganderätt"},
                {lbl:"Storlek (kvm)", ph:"185"},
                {lbl:"Tomtarea (kvm)", ph:"820"},
                {lbl:"Antal rum", ph:"5"},
                {lbl:"Byggår", ph:"1965"},
                {lbl:"Utgångspris", ph:"4 750 000 kr", full:true},
                {lbl:"Driftkostnad (kr/mån)", ph:"4 500"},
                {lbl:"Månadsavgift", ph:"—"},
              ].map(f => `
                <div style="${f.full?'grid-column:1/-1;':''}">
                  <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35);margin-bottom:5px;">${f.lbl}</label>
                  <input style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.1);border-radius:8px;padding:9px 12px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="${f.ph}" />
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Beskrivning -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:14px;">Beskrivning</div>
            <textarea style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.1);border-radius:8px;padding:10px 12px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;min-height:140px;resize:vertical;line-height:1.7;" placeholder="Beskriv fastigheten utförligt — läge, skick, renoveringar, trädgård, närmiljö..."></textarea>
          </div>

          <!-- Planritning -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:4px;">Planritning</div>
            <div style="font-size:12px;color:rgba(255,255,255,.35);margin-bottom:14px;">Ladda upp planritning som PDF eller bild.</div>
            <label id="planLabel" style="display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.04);border:1.5px dashed rgba(255,255,255,.15);border-radius:10px;padding:16px;cursor:pointer;">
              <div style="width:40px;height:40px;border-radius:9px;background:rgba(227,19,44,.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="ti ti-file-upload" style="font-size:19px;color:var(--accent);" aria-hidden="true"></i>
              </div>
              <div>
                <div style="font-size:13px;font-weight:500;color:#fff;" id="planName">Klicka för att ladda upp</div>
                <div style="font-size:11px;color:rgba(255,255,255,.35);margin-top:2px;">PDF, JPG eller PNG · Max 10 MB</div>
              </div>
              <input id="planInput" type="file" accept=".pdf,image/*" style="display:none;" />
            </label>
          </div>

          <!-- Visning -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:14px;">Visning</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              ${[
                {lbl:"Datum", ph:"2025-09-15", type:"date"},
                {lbl:"Tid", ph:"13:00–15:00", type:"text"},
                {lbl:"Anmälningslänk (valfritt)", ph:"https://...", full:true},
                {lbl:"Övrigt om visning", ph:"Parkering finns längs Storgatan", full:true},
              ].map(f => `
                <div style="${f.full?'grid-column:1/-1;':''}">
                  <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35);margin-bottom:5px;">${f.lbl}</label>
                  <input type="${f.type||'text'}" style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.1);border-radius:8px;padding:9px 12px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="${f.ph}" />
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Ansvarig mäklare -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:14px;">Ansvarig mäklare</div>
            <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:14px;background:rgba(255,255,255,.04);border-radius:10px;border:0.5px solid rgba(255,255,255,.08);">
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(227,19,44,.2);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:500;color:var(--accent);flex-shrink:0;">${broker.logo}</div>
              <div style="flex:1;">
                <div style="font-size:14px;font-weight:500;color:#fff;">${broker.name}</div>
                <div style="font-size:12px;color:rgba(255,255,255,.4);">${broker.firm}</div>
              </div>
              <button onclick="toast('Byt mäklare — kommer snart!')" style="padding:6px 12px;border-radius:7px;border:0.5px solid rgba(255,255,255,.12);background:transparent;font-size:11px;color:rgba(255,255,255,.4);cursor:pointer;font-family:var(--font-body);">Byt</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              ${[
                {lbl:"Telefon", ph:"070-123 45 67"},
                {lbl:"E-post", ph:"anna@fastighetsbyraan.se"},
              ].map(f => `
                <div>
                  <label style="display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35);margin-bottom:5px;">${f.lbl}</label>
                  <input style="width:100%;background:rgba(255,255,255,.06);border:0.5px solid rgba(255,255,255,.1);border-radius:8px;padding:9px 12px;font-size:13px;font-family:var(--font-body);color:#fff;outline:none;" placeholder="${f.ph}" />
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Synlighet -->
          <div style="background:rgba(255,255,255,.04);border:0.5px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:4px;">Synlighet</div>
            <div style="font-size:12px;color:rgba(255,255,255,.35);margin-bottom:14px;">Hur ska objektet visas på ifound?</div>
            <div style="display:flex;flex-direction:column;gap:8px;" id="visibilityOpts">
              ${[
                {val:"coming", lbl:"Coming soon", desc:"Bygg intresse innan officiell publicering. Syns utan pris."},
                {val:"active", lbl:"Till salu",   desc:"Visar pris, visningsdatum och kontaktformulär."},
                {val:"passive",lbl:"Passiv",       desc:"Syns på kartan utan att aktivt marknadsföra."},
              ].map((o,i) => `
                <div onclick="brokerSelVis(this,'${o.val}')" data-vis="${o.val}" style="display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-radius:10px;border:1.5px solid ${i===0?'#B8233A':'rgba(255,255,255,.1)'};background:${i===0?'rgba(227,19,44,.08)':'transparent'};cursor:pointer;">
                  <div style="width:17px;height:17px;border-radius:50%;border:2px solid ${i===0?'#B8233A':'rgba(255,255,255,.2)'};flex-shrink:0;margin-top:1px;background:${i===0?'#B8233A':'transparent'};display:flex;align-items:center;justify-content:center;">
                    ${i===0?'<div style="width:5px;height:5px;border-radius:50%;background:#fff;"></div>':''}
                  </div>
                  <div>
                    <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:2px;">${o.lbl}</div>
                    <div style="font-size:11px;color:rgba(255,255,255,.35);">${o.desc}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <button id="publishBtn" style="width:100%;padding:14px;border-radius:12px;border:none;background:var(--accent);color:#fff;font-size:14px;font-weight:500;font-family:var(--font-body);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;">
            <i class="ti ti-send" aria-hidden="true"></i> Publicera objekt
          </button>
          <button onclick="navigate('broker')" style="width:100%;padding:12px;border-radius:12px;border:0.5px solid rgba(255,255,255,.1);background:transparent;font-size:13px;color:rgba(255,255,255,.4);font-family:var(--font-body);cursor:pointer;">
            Spara som utkast
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("publishBtn").onclick = () => {
    toast("Objekt publicerat! Syns nu på ifound.");
    setTimeout(() => navigate("broker"), 1200);
  };

  document.getElementById("planInput").addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (file) {
      document.getElementById("planName").textContent = file.name;
      toast("Planritning uppladdad: " + file.name);
    }
  });
}

function brokerSelVis(el, val) {
  document.querySelectorAll('[data-vis]').forEach(opt => {
    opt.style.borderColor = 'rgba(255,255,255,.1)';
    opt.style.background = 'transparent';
    const radio = opt.querySelector('div');
    if (radio) { radio.style.borderColor = 'rgba(255,255,255,.2)'; radio.style.background = 'transparent'; radio.innerHTML = ''; }
  });
  el.style.borderColor = '#B8233A';
  el.style.background = 'rgba(227,19,44,.08)';
  const radio = el.querySelector('div');
  if (radio) { radio.style.borderColor = '#B8233A'; radio.style.background = '#B8233A'; radio.innerHTML = '<div style="width:5px;height:5px;border-radius:50%;background:#fff;"></div>'; }
}

function brokerViewMessages(id) {
  const listing = MOCK_BROKER_LISTINGS.find(l => l.id === id);
  if (!listing) return;
  toast(`${listing.messages || 0} meddelanden för ${listing.address}`);
}

function brokerEditListing(id) {
  toast("Redigera objekt — kommer snart!");
}

// =========================
// Render & boot
// =========================
// =========================
// TILLBAKA (24 nov 2026)
// =========================
// Mobilens tillbaka-knapp (och webbläsarens) ska stanna i ifound: varje byte
// av vy blir ett steg i webbläsarens historik. Är något öppet ovanpå sidan —
// en ruta, husets sida eller panelen på kartan — stänger tillbaka det först.
let _historikVy = null;      // vyn som ligger överst i historiken
let _historikDjup = 0;       // hur många steg vi själva lagt till
let _franHistorik = false;   // render() som orsakats av tillbaka-knappen

function historikSteg() {
  try { sessionStorage.setItem("ifound_vy", currentView); } catch {}
  if (_franHistorik) { _historikVy = currentView; return; }
  if (currentView === _historikVy) return;
  try {
    if (_historikVy === null) history.replaceState({ ifound: 1, vy: currentView, djup: 0 }, "");
    else { _historikDjup++; history.pushState({ ifound: 1, vy: currentView, djup: _historikDjup }, ""); }
  } catch {}
  _historikVy = currentView;
}

// Rutor som stängs med tillbaka, överst först.
const TILLBAKA_RUTOR = ["inforuta", "samtal-overlay", "type-picker-overlay", "postcard-modal-overlay",
  "interest-modal-overlay", "rental-modal-overlay", "claim-modal-overlay", "auth-modal-overlay",
  "admin-anv-overlay", "area-search-overlay"];

function stangOverstaLagret() {
  for (const id of TILLBAKA_RUTOR) {
    const el = document.getElementById(id);
    if (el) { el.remove(); if (!document.querySelector(".modal-overlay, [id$='-overlay']")) document.body.style.overflow = ""; return true; }
  }
  if (window._husSida) { closeHusSida(); return true; }
  const panel = document.getElementById("panel");
  if (currentView === "map" && panel && !panel.classList.contains("hidden")) { closePanel(); return true; }
  return false;
}

window.addEventListener("popstate", e => {
  if (stangOverstaLagret()) {
    // Lägg tillbaka steget vi just lämnade — vi står kvar på samma sida.
    try { history.pushState({ ifound: 1, vy: currentView, djup: _historikDjup }, ""); } catch {}
    return;
  }
  const st = e.state;
  if (!st?.ifound) return;
  _historikDjup = st.djup || 0;
  if (st.vy === currentView) return;
  _franHistorik = true;
  try { currentView = st.vy; render(); } finally { _franHistorik = false; }
});

// Synliga tillbaka-knappar: ett steg bakåt om det finns ett, annars hem.
function tillbaka() {
  if (_historikDjup > 0) history.back();
  else navigate("welcome");
}

function render() {
  historikSteg();
  renderView();
  const s = loadSession();
  if (arAdmin() || isBroker()) return;
  if (currentView === "brokerWelcome") return;
  let active = "welcome";
  if (currentView === "map") active = "map";
  else if (currentView === "buildNew") active = "welcome";
  else if (currentView === "feed" || currentView.startsWith("property_")) active = "feed";
  else if (currentView !== "welcome" && s?.email) active = "profile";
  mountBottomTabs(active);
}

function renderView() {
  const session = loadSession();

  // Anonymous users can access welcome, feed, map, property views
  if (!session?.email) {
    if (currentView === "brokerWelcome" && MAKLARDEMO_PA) { renderBrokerWelcome(); return; }
    if (currentView === "feed")   { renderFeed(); return; }
    if (currentView === "map")    { renderMapView(); return; }
    if (currentView === "buildNew") { renderBuildNew(); return; }
    if (currentView === "saved") { renderSaved(); return; }
    if (currentView.startsWith("property_")) { renderPropertyView(); return; }
    renderWelcome(); return;
  }
  if (arAdmin()) { renderAdmin(); return; }
  if (isBroker()) {
    if (currentView === "brokerAddListing") { renderBrokerAddListing(); return; }
    if (currentView === "feed")   { renderFeed(); return; }
    if (currentView === "map")    { renderMapView(); return; }
    if (currentView === "buildNew") { renderBuildNew(); return; }
    if (currentView === "saved") { renderSaved(); return; }
    if (currentView.startsWith("property_")) { renderPropertyView(); return; }
    if (currentView === "broker" || currentView === "dashboard") { renderBrokerDashboard(); return; }
    renderBrokerDashboard(); return;
  }
  if (currentView === "welcome") { renderWelcome(); return; }
  if (currentView === "map") { renderMapView(); return; }
  if (currentView === "feed") { renderFeed(); return; }
  if (currentView === "buildNew") { renderBuildNew(); return; }
  if (currentView === "saved") { renderSaved(); return; }
  if (currentView.startsWith("property_")) { renderPropertyView(); return; }
  renderDashboard();
}

window.addEventListener("keydown", ev => {
  if (ev.key !== "Escape") return;
  if (window._husSida) { closeHusSida(); return; }
  if (currentView === "map") closePanel();
});

(async () => {
  // Städa bort det gamla lokala kontosystemet: lösenord i klartext och det
  // förinlagda adminkontot. Bostadsprofiler per e-post får ligga kvar.
  try {
    const users = loadUsers();
    delete users["admin@ifound.se"];
    for (const e of Object.keys(users)) {
      if (users[e] && !users[e].isBroker) delete users[e].password;
    }
    saveUsers(users);
    const gammal = safeJsonParse(localStorage.getItem(LS_SESSION), null);
    if (gammal && !gammal.isBroker) localStorage.removeItem(LS_SESSION);
  } catch {}

  // Vem är inloggad? Högst tre sekunder — svarar inte servern ritas sidan
  // som utloggad, och inloggningen dyker upp när svaret väl kommer.
  const kontoKlart = laddaKonto();
  const hann = await Promise.race([
    kontoKlart.then(() => true),
    new Promise(r => setTimeout(() => r(false), 3000)),
  ]);
  // Utloggad: inget lokalt ägarskap från ett tidigare konto får ligga kvar.
  if (!KONTO && !loadSession()?.isBroker) speglaAgarskap(null);

  // Inloggning eller utloggning i en annan flik, eller en session som gått ut.
  // Inga anrop till servern direkt i lyssnaren — supabase-js låser sig då.
  sbKlient().auth.onAuthStateChange((event) => {
    if (event === "PASSWORD_RECOVERY") { setTimeout(openNyttLosenord, 0); return; }
    if (event !== "SIGNED_IN" && event !== "SIGNED_OUT") return;
    setTimeout(async () => {
      const fore = KONTO?.id || null;
      await laddaKonto();
      if ((KONTO?.id || null) !== fore) render();
    }, 0);
  });

  // Uppdaterar man sidan ska man stanna där man var (30 nov 2026). Annars:
  // inloggad → Min sida, utloggad → startsidan. Förut hamnade inloggade
  // alltid i Utforska.
  const session = loadSession();
  let sparadVy = null;
  try { sparadVy = sessionStorage.getItem("ifound_vy"); } catch {}
  const VYER_ATT_MINNAS = ["welcome", "map", "dashboard", "saved", "buildNew"];
  if (arAdmin()) currentView = "admin";
  else if (sparadVy && VYER_ATT_MINNAS.includes(sparadVy) && (session?.email || sparadVy !== "dashboard")) currentView = sparadVy;
  else currentView = session?.email ? "dashboard" : "welcome";
  render();

  // Kom besökaren hit via en länk i ett mejl?
  if (URL_AUTH.fel) {
    rensaAuthUrl();
    toast(/expired|invalid/i.test(URL_AUTH.kod || URL_AUTH.fel)
      ? "Länken har gått ut eller redan använts. Begär en ny under Logga in → Glömt lösenordet."
      : "Länken fungerade inte: " + URL_AUTH.fel);
  } else if (URL_AUTH.typ === "recovery") {
    kontoKlart.then(() => {
      rensaAuthUrl();
      if (KONTO) openNyttLosenord();
      else toast("Länken har gått ut eller redan använts. Begär en ny under Logga in → Glömt lösenordet.");
    });
  } else if (URL_AUTH.typ === "signup" || URL_AUTH.typ === "email_change") {
    kontoKlart.then(() => {
      rensaAuthUrl();
      if (!KONTO) return;
      toast(URL_AUTH.typ === "signup" ? "E-posten är bekräftad — välkommen!" : "Din nya e-post är bekräftad.");
      if (URL_AUTH.typ === "signup") { currentView = arAdmin() ? "admin" : "dashboard"; render(); }
    });
  }

  // Hann inloggningen inte klart på tre sekunder ritades sidan som utloggad.
  // Rita om när den väl är klar — annars syns varken Min sida eller admin
  // förrän man laddar om.
  // Olästa meddelanden: en rad när man kommer in, ingen e-post ännu.
  kontoKlart.then(async () => {
    if (!KONTO) return;
    fortsattVantandeClaim();
    await hamtaMinaSamtal();
    const n = olastaTotalt();
    if (n) toast(`Du har ${n} ${n === 1 ? "oläst meddelande" : "olästa meddelanden"} — se Min sida.`);
  });

  if (!hann) {
    kontoKlart.then(() => {
      if (!KONTO) return;
      if (arAdmin()) currentView = "admin";
      else if (currentView === "welcome" && !sparadVy) currentView = "dashboard";   // inloggad: Min sida först
      render();
    });
  }
})();


// =========================
// DIAGNOSTIK — kör ifoundTypeStats() i konsolen för att se täckningsgrad,
// och ifoundReclassify() för att tvinga en omklassning av hela området.
// =========================
window.ifoundTypeStats = function () {
  const st = loadState();
  const types = st.buildingTypes || {};
  const sources = st.typeSources || {};
  const feats = (lastGeoJson?.features || []);
  const total = feats.length;
  let known = 0;
  const byType = {}, bySource = {};
  for (const f of feats) {
    const pid = getParcelId(f);
    const t = getKnownType(pid);
    if (t) { known++; byType[t] = (byType[t] || 0) + 1; }
    const src = sources[pid] || (t ? "manuell" : "—");
    bySource[src] = (bySource[src] || 0) + 1;
  }
  console.log(`[ifound] Täckning: ${known} av ${total} (${total ? Math.round(known / total * 100) : 0}%)`);
  console.table(byType);
  console.table(bySource);
  console.log("Overpass-fel denna session:", _overpassFailures, "| Förklassning klar:", !!localStorage.getItem(PREFETCH_FLAG));
  return { total, known, byType, bySource };
};

window.ifoundReclassify = function () {
  const st = loadState();
  st.buildingTypes = {};
  st.typeSources = {};
  saveState(st);
  localStorage.removeItem(PREFETCH_FLAG);
  localStorage.removeItem("ifound_osm_prefetch_at");
  _overpassFailures = 0;
  _prefetchAttempts = 0;
  console.log("[ifound] Cache rensad. Startar omklassning...");
  prefetchBuildingTypesInView();
};
