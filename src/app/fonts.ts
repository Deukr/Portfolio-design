import { Arimo } from "next/font/google";

// Arimo має ті самі метрики, що й Arial із макета, і підтримує кирилицю.
export const arimo = Arimo({
  subsets: ["latin", "cyrillic"],
  variable: "--font-arimo",
});
