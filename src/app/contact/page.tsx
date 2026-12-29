import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { OfficeAddress } from "@/components/ui/office-address";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Hydel Engineering Co. in Hayatabad, Peshawar by phone, email or the enquiry form.",
  path: "/contact",
});

const mapQuery = encodeURIComponent(company.mapQuery);
const linkClass = "font-medium text-blue underline underline-offset-4 hover:text-navy";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        intro="Call, email or send us a message about your project."
        image="riverHills"
        phase={3.6}
      />

      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:py-24">
        <section aria-labelledby="enquiry" className="min-w-0">
          <SectionHeading id="enquiry" title="Send a message" />
          <div className="mt-10">
            <ContactForm />
          </div>
        </section>

        <section aria-labelledby="office" className="min-w-0">
          <SectionHeading id="office" title="Our office" />
          <address className="mt-10 space-y-6 text-lg not-italic">
            <div className="flex gap-4">
              <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0 text-blue" />
              <div>
                <p>
                  <OfficeAddress />
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-1 inline-block text-base ${linkClass}`}
                >
                  Open in Google Maps
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail aria-hidden="true" className="mt-1 size-6 shrink-0 text-blue" />
              <a href={`mailto:${company.email}`} className={`min-w-0 text-base [overflow-wrap:anywhere] sm:text-lg ${linkClass}`}>
                {company.email}
              </a>
            </div>
            {company.phones.map((phone) => (
              <div key={phone.href} className="flex gap-4">
                <Phone aria-hidden="true" className="mt-1 size-6 shrink-0 text-blue" />
                <a href={phone.href} className={linkClass}>
                  {phone.label}
                </a>
              </div>
            ))}
          </address>
        </section>
      </div>

      <iframe
        title="Map of Sector H-3, Phase 2, Hayatabad, Peshawar"
        src={`https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[26rem] w-full border-0 bg-mist"
      />
    </>
  );
}
