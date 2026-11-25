const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15127.980262114608!2d73.94790775541992!3d18.574261200000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c3cd6a4ff67b%3A0x5494fb7381d7d265!2sMOTM%20Technologies!5e0!3m2!1sen!2sus!4v1795602620463!5m2!1sen!2sus";

export function MapEmbed() {
  return (
    <div className="premium-card overflow-hidden p-0">
      <iframe
        src={MAP_SRC}
        title="IndiGTM office location"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-72 w-full grayscale-[15%] sm:h-80"
        style={{ border: 0 }}
      />
    </div>
  );
}
