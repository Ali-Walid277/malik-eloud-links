import { ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    username: "MALIK EL OUD",
    url: "https://www.facebook.com/share/192opWnmv6/",
    icon: "/facebook.jpg",
  },
  {
    name: "Instagram",
    username: "@malek_el3ood",
    url: "https://www.instagram.com/malek_el3ood?hvrq=NGhreHY2azhqbjkw",
    icon: "/insta.jpg",
  },
  {
    name: "TikTok",
    username: "MALIK EL OUD",
    url: "https://vm.tiktok.com/ZS95q1NKBX9yQ-ThJKt/",
    icon: "/tiktok-icon2.jpg",
  },
];

function SocialLinks() {
  return (
    <section className="mt-12">
      <div className="mb-6 text-center">
        <p className="text-xs tracking-[0.3em] text-primary">CONNECT WITH US</p>

        <h2 className="mt-2 font-serif text-2xl text-text">
          Follow Our Journey
        </h2>

        <p className="mt-2 text-sm text-muted" dir="rtl">
          تابعنا واكتشف أحدث عطورنا
        </p>
      </div>

      <div className="space-y-3">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background">
              <img
                src={social.icon}
                alt={social.name}
                className="h-7 w-7 object-contain"
              />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-text">{social.name}</h3>

              <p className="mt-1 text-xs text-muted">{social.username}</p>
            </div>

            <ArrowUpRight
              size={20}
              className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

export default SocialLinks;
