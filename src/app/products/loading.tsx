export default function Loading() {
  return (
    <div className="pt-32 pb-section container mx-auto px-6 lg:px-12 flex flex-col min-h-screen animate-pulse">
      <div className="mb-16">
        <div className="h-16 w-3/4 md:w-1/2 bg-[#EBE7E0] rounded-sm mb-6"></div>
        <div className="h-4 w-full max-w-2xl bg-[#EBE7E0] rounded-sm mb-2"></div>
        <div className="h-4 w-4/5 max-w-2xl bg-[#EBE7E0] rounded-sm"></div>
      </div>

      <div className="flex gap-8 mb-12 border-b border-foreground/10 pb-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-4 w-16 bg-[#EBE7E0] rounded-sm pb-4"></div>
        ))}
      </div>

      <div className="grid gap-x-8 gap-y-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="flex flex-col items-center w-full">
            <div className="w-full aspect-[4/5] bg-[#EBE7E0] mb-6"></div>
            <div className="h-6 w-3/4 bg-[#EBE7E0] rounded-sm mb-3"></div>
            <div className="h-3 w-1/2 bg-[#EBE7E0] rounded-sm"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
