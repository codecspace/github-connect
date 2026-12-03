type Property = {image:string;type:string;name:string;alt:string;brief:string;story:string;features:string[];slug?:string;developer?:string;locality?:string;city?:string;status?:string;price?:number;sample?:boolean;configuration?:string;carpetArea?:string;possession?:string;rera?:string}
export const properties: Property[]
export function propertyCard(property:Property): string
export function slugOf(property:Property): string
export function pathOf(property:Property): string
export function priceOf(property:Property): string
export function isSample(property:Property): boolean
export function esc(value?: unknown): string
