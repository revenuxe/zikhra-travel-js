import Header from '@/components/Header';

export default function PackagesLoading() {
  return <><Header/><main aria-label="Loading packages" role="status" className="mx-auto max-w-6xl space-y-5 px-4 pb-24 pt-28 sm:px-6"><span className="sr-only">Loading package details</span><div aria-hidden="true" className="animate-pulse space-y-5 motion-reduce:animate-none"><div className="h-48 rounded-3xl bg-[#eae8e1]"/><div className="flex gap-3"><div className="h-12 w-24 rounded-xl bg-[#eae8e1]"/><div className="h-12 w-40 rounded-xl bg-[#eae8e1]"/></div><div className="overflow-hidden rounded-3xl border border-black/10 bg-white"><div className="h-32 bg-[#eae8e1]"/><div className="space-y-4 p-5"><div className="h-7 w-3/4 rounded bg-[#eae8e1]"/><div className="h-4 w-full rounded bg-[#f0eee8]"/><div className="h-4 w-2/3 rounded bg-[#f0eee8]"/><div className="h-16 rounded-xl bg-[#f0eee8]"/></div></div></div></main></>;
}
