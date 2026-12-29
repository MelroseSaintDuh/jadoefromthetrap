#!/usr/bin/env bash
# Local smoke checks for the built site. Usage: bash scripts/smoke.sh [base]
set -u
BASE="${1:-http://localhost:3000}"
NOW_MS=$(( $(date +%s%3N) - 5000 ))

echo "== not configured (expected 503)"
curl -s -X POST "$BASE/api/contact" -H 'Content-Type: application/json' \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"topic\":\"press\",\"message\":\"This is a validation test message.\",\"website\":\"\",\"form_started_at\":\"$NOW_MS\"}" \
  -w "\nstatus=%{http_code}\n"

echo "== contact page"
curl -s "$BASE/contact" -o /tmp/contact.html
grep -o 'Email the inbox directly\|Direct contact\|contact-fallback\|Start the conversation\|ContactFallback' /tmp/contact.html | sort | uniq -c

echo "== home html"
curl -s "$BASE/" -o /tmp/home.html
for s in 'JADOE' 'FROMTHETRAP' 'The catalogue' 'The video archive' 'Book' 'application/ld+json' 'MusicGroup' 'og:title' 'twitter:card' 'rel="canonical"'; do
  c=$(grep -o "$s" /tmp/home.html | wc -l)
  echo "$s = $c"
done
grep -o 'canonical" href="[^"]*"' /tmp/home.html
grep -o '<title>[^<]*' /tmp/home.html

echo "== video page embed"
curl -s "$BASE/videos/ceo" | grep -o 'youtube-nocookie.com/embed/[A-Za-z0-9_-]*' | head -2
echo "== release page embed"
curl -s "$BASE/music/ceo" | grep -o 'embed.music.apple.com[^"]*' | head -2
echo "== robots / sitemap / og"
curl -s "$BASE/robots.txt" | head -4
echo "sitemap locs: $(curl -s "$BASE/sitemap.xml" | grep -c '<loc>')"
curl -s -o /dev/null -w "og=%{http_code} type=%{content_type}\n" "$BASE/opengraph-image"
echo "== 404"
curl -s -o /dev/null -w "missing=%{http_code}\n" "$BASE/this-route-does-not-exist"

echo "== all section routes"
for r in / /music /videos /career /collaborations /gallery /about /news /contact /socials /music/stay-in-ya-lane /videos/doing-enough /videos/move-bitch-visualizer /videos/interview-cancer; do
  echo "$(curl -s -o /dev/null -w '%{http_code}' "$BASE$r") $r"
done
