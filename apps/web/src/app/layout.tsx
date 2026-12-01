import type {ReactNode} from 'react';
import localFont from 'next/font/local';
import {getContent,basePath} from '../lib/content';
import {MotionController} from '../components/motion-controller';
import './globals.css';
const display=localFont({src:'../../public/fonts/barlow-condensed-latin-700.woff2',weight:'700',style:'normal',display:'swap',variable:'--font-condensed'});
export const metadata={robots:{index:false,follow:false},icons:{icon:`${basePath}/icon.svg`}};
export default function Layout({children}:{children:ReactNode}){const c=getContent();return <html lang="nb"><body className={display.variable}><MotionController/><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:p-4 focus:text-white">{c.skip}</a><div className="border-b border-line px-4 py-2 text-center text-xs text-muted">{c.preview}</div><div className="mx-auto max-w-site">{children}</div></body></html>}
