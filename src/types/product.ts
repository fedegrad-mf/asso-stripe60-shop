export type DisplayProduct = {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  priceId: string;
  unitAmount: number | null;
  currency: string;
  interval: string | null;
};
