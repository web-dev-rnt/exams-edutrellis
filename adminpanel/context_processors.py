# adminpanel/context_processors.py
from .models import NavbarSettings, FooterSettings, FooterLink, FooterLegalLink
from video_courses.models import Category
from django.conf import settings
from django.core.cache import cache
from django.templatetags.static import static

# ── Site-wide contact constants ──────────────────────────────────────────────
SITE_EMAIL = "support@edutrellis.in"  # customer support
SITE_CEO_EMAIL = "ceo@edutrellis.in"  # escalations / partnerships
SITE_PHONE = "9194130645"
SITE_PHONE_DISPLAY = "+91 91941 30645"
SITE_WHATSAPP_NUMBER = "919194130645"  # country code + number, no +
SITE_WHATSAPP_URL = (
    f"https://wa.me/{SITE_WHATSAPP_NUMBER}"
    "?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20EduTrellis%20test%20series"
)
SITE_SUPPORT_HOURS = "Mon to Fri, 10 AM to 7 PM"
# schema.org OpeningHoursSpecification for the support line.
SITE_SUPPORT_HOURS_SPEC = {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "10:00",
    "closes": "19:00",
}
SITE_ADDRESS = "P-109, Prembagh, Shahpur, Chinhat, Lucknow, Uttar Pradesh 226028"
SITE_MAPS_URL = "https://maps.google.com/?q=P-109+Prembagh+Shahpur+Chinhat+Lucknow+Uttar+Pradesh+226028"
SITE_MAP_EMBED_URL = (
    "https://www.google.com/maps?q=P-109+Prembagh+Shahpur+Chinhat+Lucknow+Uttar+Pradesh+226028&output=embed"
)
# Same address split into schema.org PostalAddress parts for structured data.
SITE_POSTAL_ADDRESS = {
    "streetAddress": "P-109, Prembagh, Shahpur, Chinhat",
    "addressLocality": "Lucknow",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "226028",
    "addressCountry": "IN",
}
SITE_STUDENTS_TRAINED = "10,000+"
# ─────────────────────────────────────────────────────────────────────────────

# ── SEO defaults ─────────────────────────────────────────────────────────────
SITE_NAME = "EduTrellis"
SEO_DEFAULT_TITLE = "EduTrellis | Online Test Series & Mock Tests for Board and Competitive Exams"
SEO_DEFAULT_DESCRIPTION = (
    "Online test series by EduTrellis: exam-pattern mock tests, PYQs and instant analysis "
    "for board and competitive exams. 10,000+ students trained."
)
SEO_KEYWORDS = (
    "EduTrellis, online test series, mock tests, mock test series, online mock test, "
    "previous year papers, PYQ, practice tests, board exam test series, CBSE test series, "
    "competitive exam test series, SSC mock test, banking mock test, JEE mock test, NEET mock test, "
    "test series Lucknow"
)
SEO_DEFAULT_IMAGE = "img/brand/logo-horizontal.png"
# ─────────────────────────────────────────────────────────────────────────────


def site_contact(request):
    """
    Injects sitewide contact details into every template context.
    Usage in templates:
        {{ site_contact.email }}
        {{ site_contact.phone }}
        {{ site_contact.whatsapp_url }}
        {{ site_contact.address }}
        {{ site_contact.hours }}
    """
    return {
        "site_contact": {
            "email": SITE_EMAIL,
            "ceo_email": SITE_CEO_EMAIL,
            "phone": SITE_PHONE,
            "phone_display": SITE_PHONE_DISPLAY,
            "whatsapp_number": SITE_WHATSAPP_NUMBER,
            "whatsapp_url": SITE_WHATSAPP_URL,
            "hours": SITE_SUPPORT_HOURS,
            "address": SITE_ADDRESS,
            "maps_url": SITE_MAPS_URL,
            "students_trained": SITE_STUDENTS_TRAINED,
        }
    }


def seo(request):
    """
    Injects SEO defaults into every template context.
    Canonical URLs always point at settings.SITE_URL so www/non-www and
    alternate domains consolidate onto one indexed origin.
        {{ seo.title }}  {{ seo.description }}  {{ seo.canonical_url }}  {{ seo.image }}
    """
    site_url = settings.SITE_URL
    return {
        "seo": {
            "site_name": SITE_NAME,
            "site_url": site_url,
            "title": SEO_DEFAULT_TITLE,
            "description": SEO_DEFAULT_DESCRIPTION,
            "keywords": SEO_KEYWORDS,
            "canonical_url": f"{site_url}{request.path}",
            "image": f"{site_url}{static(SEO_DEFAULT_IMAGE)}",
        }
    }


def navbar_settings(request):
    """Make navbar settings available in all templates"""
    try:
        settings = cache.get("site-navbar-settings-v3")
        if settings is None:
            settings = NavbarSettings.objects.filter(is_active=True).first()
        if not settings:
            settings = NavbarSettings.objects.create(
                contact_number=SITE_PHONE,
                contact_type="whatsapp",
            )
        cache.set("site-navbar-settings-v3", settings, 300)
        return {"navbar_settings": settings}
    except Exception as e:
        import logging
        logging.getLogger(__name__).warning("navbar_settings context processor error: %s", e)
        return {"navbar_settings": None}


def footer_settings(request):
    """Make footer settings available in all templates"""
    try:
        cached_footer = cache.get("site-footer-settings-v3")
        if cached_footer is None:
            settings = FooterSettings.objects.filter(is_active=True).first()
            footer_links = list(FooterLink.objects.filter(is_active=True))
            footer_legal_links = list(FooterLegalLink.objects.filter(is_active=True))
        else:
            settings, footer_links, footer_legal_links = cached_footer

        if not settings:
            settings = FooterSettings.objects.create(
                email=SITE_EMAIL,
                copyright_text="Copyright \u00a9 2026 EduTrellis. All rights reserved.",
            )

        cache.set(
            "site-footer-settings-v3",
            (settings, footer_links, footer_legal_links),
            300,
        )

        return {
            "footer_settings": settings,
            "footer_links": footer_links,
            "footer_legal_links": footer_legal_links,
        }
    except Exception as e:
        import logging
        logging.getLogger(__name__).warning("footer_settings context processor error: %s", e)
        return {
            "footer_settings": None,
            "footer_links": [],
            "footer_legal_links": [],
        }
