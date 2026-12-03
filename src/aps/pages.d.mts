export type View = 'home' | 'portfolio' | 'firm' | 'advisory' | 'contact' | 'buyer-guide' | 'properties/poolside-villa' | 'properties/city-workspace' | 'properties/courtyard-residence'
export const descriptions: Record<View, [string,string]>
export function page(which: View): string
