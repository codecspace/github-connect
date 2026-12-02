export type View = 'home' | 'buyer-guide' | 'portfolio' | 'firm' | 'advisory' | 'contact' | 'properties/poolside-villa' | 'properties/city-workspace' | 'properties/courtyard-residence'
export const descriptions: Record<View, [string,string]>
export function page(which: View): string
