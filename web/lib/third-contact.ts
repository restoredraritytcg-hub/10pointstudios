/**
 * Third contact path, beside email.
 * Off until Scott chooses click-to-call or a booking link and supplies the value.
 * Do not invent a phone number or a booking URL.
 */
export type ThirdContactConfig =
  | { enabled: false }
  | { enabled: true; kind: "phone"; phone: string }
  | { enabled: true; kind: "booking"; url: string };

export const thirdContact: ThirdContactConfig = { enabled: false };
