import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { articleDate, type Article } from '@/lib/wordpress';

export function ArticleImage({article, className=''}:{article:Article;className?:string}) { return <div className={`relative overflow-hidden bg-sand ${className}`}>{article.image ? (
  // WordPress provides responsive image variants; no external image optimizer configuration needed.
  // eslint-disable-next-line @next/next/no-img-element
  <img src={article.image} alt={article.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
) : <div className="flex h-full items-center justify-center font-display text-2xl text-muted">salt.snap</div>}</div>; }
export function ArticleCard({article,index}:{article:Article;index?:number}) {return <Link href={`/articles/${article.slug}`} prefetch={false} className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card transition-colors hover:border-coral/50"><ArticleImage article={article} className="aspect-[16/10]"/><div className="flex flex-1 flex-col p-4 md:p-5"><div className="flex items-center justify-between gap-2 text-xs"><span className="font-medium uppercase tracking-wider text-coral">{article.categories[0]?.name || 'Stories'}</span>{index!==undefined&&<span className="text-muted">{String(index+1).padStart(2,'0')}</span>}</div><h3 className="font-display mt-2 text-xl leading-snug group-hover:text-coral">{article.title}</h3><p className="mt-2 line-clamp-2 text-sm text-muted">{article.excerpt}</p><div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs text-muted"><span>{articleDate(article.date)}</span><ArrowUpRight className="size-4 text-coral" aria-hidden="true"/></div></div></Link>;}
