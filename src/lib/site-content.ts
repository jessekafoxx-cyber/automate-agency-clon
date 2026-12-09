const BASE = "https://vibe.filesafe.space/1796739051909256960/assets/";

export const IMG = {
  logo: "https://vibe.filesafe.space/1796739051909256960/attachments/1fba6cd2-a24c-4d2c-9b70-03fbc974220b.png",
  founder:
    "https://vibe.filesafe.space/1796739051909256960/attachments/847f5064-4377-450e-80ed-639c4c69c6a7.jpg",
  workshopMeeting:
    "https://vibe.filesafe.space/1796739051909256960/attachments/fdac1536-68e6-4d80-a151-95f2f0b0a4be.jpg",
  david: `${BASE}80c55fde-1148-4d9d-97bc-079b862a8c76.jpg`,
  gianluca: `${BASE}8b6c6a23-3060-4a0b-b0c8-212564d67c14.jpg`,
  domonique: `${BASE}074d2cdc-9cf8-41cf-8f45-596f9a1ff1f9.jpg`,
  howard: `${BASE}933c26a5-fd04-4b12-9237-740f042c4bb2.jpg`,
  taki: `${BASE}e51a0a56-e779-476f-a483-b1478e97faaa.webp`,
  jonathan: `${BASE}0bfa4555-0b52-4e89-8689-ad62791a8272.jpg`,
  carl: `${BASE}0598b6b5-3261-4fc6-ba23-c999fddc22b0.webp`,
  alex: `${BASE}4c56569a-55ff-49c8-b596-a3cd3ebc2efd.jpg`,
  brody: `${BASE}cc481299-b85d-4fb0-82f9-14676251107b.jpg`,
  nick: `${BASE}8ed8d10a-e9f6-4eee-8c5e-87ce5fd1a80a.jpg`,
  hana: `${BASE}541d8064-a0fb-4c81-8d72-23fd0e61987f.jpg`,
  ari: `${BASE}cfa7e985-de4f-4b28-8aef-87ef8cbf7120.webp`,
  francesca: `${BASE}aa107664-6480-4f7b-8947-e8a67323d0f4.jpg`,
  matt: `${BASE}468e89f2-1fc1-407e-af64-b6299bd03a42.jpg`,
} as const;

// In-app booking page (uses the connected calendar integration).
export const CALENDLY_URL = "/book";
// Empty so `${SITE_ORIGIN}/path` resolves to same-origin in-app routes.
export const SITE_ORIGIN = "";
