import { Inter } from 'next/font/google';
import { Lusitana } from 'next/font/google';
import { Poppins } from 'next/font/google';
import { Montserrat } from 'next/font/google';
import { Playfair_Display } from 'next/font/google';




export const inter = Inter({ subsets: ['latin'] });
export const lusitana = Lusitana({ weight: ['400', '700'], subsets: ['latin']})
export const poppins = Poppins({ weight: ['100' , '200' , '300' , '400' , '500' , '600' , '700' , '800' , '900'], subsets: ['latin'] });
export const montserrat = Montserrat();
export const playfairDisplay = Playfair_Display();