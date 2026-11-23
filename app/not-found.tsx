import Link from "next/link";
export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-stone-600">That page does not exist or has moved. Try the homepage or a category below.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/" className="rounded-full bg-orange-700 px-4 py-2 font-semibold text-white">Homepage →</Link>
        <Link href="/menu/burgers" className="rounded-full border border-orange-300 px-4 py-2 font-semibold text-orange-800">Burgers →</Link>
        <Link href="/menu/breakfast" className="rounded-full border border-orange-300 px-4 py-2 font-semibold text-orange-800">Breakfast →</Link>
        <Link href="/menu-prices" className="rounded-full border border-orange-300 px-4 py-2 font-semibold text-orange-800">Prices →</Link>
      </div>
    </div>
  );
}
