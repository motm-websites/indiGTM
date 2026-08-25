export function MapEmbed({ address }: { address: string }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <div className="premium-card overflow-hidden p-0">
      <iframe
        src={src}
        title="IndiGTM office location"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full grayscale-[15%] sm:h-80"
        style={{ border: 0 }}
      />
    </div>
  );
}
