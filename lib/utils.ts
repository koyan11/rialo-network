import{clsx,type ClassValue}from'clsx'
import{twMerge}from'tailwind-merge'
export function cn(...inputs:ClassValue[]){return twMerge(clsx(inputs))}
export function shortenAddress(a:string,c=4){return`${a.slice(0,c+2)}...${a.slice(-c)}`}
