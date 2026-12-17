'use client';
import { useState } from 'react';
import { Share2 } from 'lucide-react';
export function ShareArticle({url,title}:{url:string;title:string}){const [status,setStatus]=useState('Share story');async function share(){try{if(navigator.share){await navigator.share({url,title});return;}await navigator.clipboard.writeText(url);setStatus('Link copied');}catch(e){if(!(e instanceof Error&&e.name==='AbortError'))setStatus('Could not share');}}return <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-2 text-xs" aria-live="polite"><Share2 className="size-4"/>{status}</button>;}
