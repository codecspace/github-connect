type Property = {image:string;type:string;name:string;alt:string;brief:string;story:string;features:string[]}
export const properties: Property[]
export function propertyCard(property:Property): string
export function propertyDialog(property:Property): string
export function imageSelector():string
