// Represents a guest attending the Christmas dinner.
export type Guest = {
  id: string;
  name: string;
  attendingWith?: string[];
};

// Represents a dish brought to the Christmas dinner.
export type Dish = {
  id: string;
  name:string;
  type: "savory" | "sweet";
  guestId: string;
};

// Combined type for local component usage
export type GuestEntry = {
  id: string;
  name: string;
  companions: string;
  savoryDish: string;
  sweetDish: string;
};
