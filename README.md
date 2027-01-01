# Bar Golf, Beaches Turks & Caicos (DRAFT v1, 2026-12-27)
Offline phone scorecard (single index.html + sw.js + manifest). Scores in localStorage. Game moves between phones via "Copy game code" on Board.
Sources: beaches.com/resorts/turks-caicos/restaurants (official, fetched 12-27), turkstreasures.com bars guide (2026), marvelousmousetravels.com (2023: Dirty Monkey, Club Liquid).
Not confirmed: piano bar / Le Bar de Musique, Key West Village bar names, Club Liquid still open, Bayside Bar. Resort says 14 bars, names few online.
Public link plan: GitHub Pages repo bradyfirenze/bar-golf-tci (same as Golf HQ). Waiting on Brady's yes via CTO.

## Live (Dec 27 2026)
Published on Brady's tap: https://bradyfirenze.github.io/bar-golf-tci/ (repo bradyfirenze/bar-golf-tci, public). To update: copy index.html sw.js manifest.json icons into a clone, bump the cache name in sw.js, push with git -c credential.helper='!gh auth git-credential' push.

## Live scores (Dec 27)
Every phone in a game shares scores live through free public relays (HiveMQ and EMQX, no account). Each tap is a tiny saved message, so late joiners get the whole game. Invite link = the app link with ?g=<game code>. Newest tap wins if two phones change the same box.

## Best 9 + host editing (Dec 30 2026)
Brady: "i've never heard of kelly's. make sure circle bar is in there", then "one of the swimming bars to be the last one. maybe the italian swim up bar", Iguanas is a non-swimming bar, and wants to be admin and edit rules/challenges live in the app.
Best 9: jerk, azpool, iguanas (dry), tbswim, bru, sky, circle, cricketers, itswim. Circle Bar = Italian Village, just outside Mario's (Tripadvisor guest reviews). Kelly's stays in the 18: in the turkstreasures.com guide (author stayed Aug 2026) and a 2026 map list. Old Best 9 games convert on load; stops already scored stay put.
Host: open ?host=1 once to set the code (synced as a salted hash at `adm`). Log in on any phone at the bottom of Rules. Edits sync at `e/<stop>`, `er/<rule section>`, `ep` (points). Keeps friends out; the relays are public, so it is not a strong lock. Forgot the code: publish `adm` as null with a newer time, then set it again.

## Own score only (Dec 30 2026)
Brady: Play should "only show the person who you're logged in as that way I can't adjust someone else's score and vice versa". Play shows only your own card; everyone's totals are read-only on Board. Fixing a wrong name: "Not you?" at the top.

## Hole page, host editing from Course, editable Best 9 (Jan 1 2027)
Tapping a stop in Course opens its own page (challenge, drink, time, details), no longer jumps to Play. Host sees Edit this stop there; others see Host login once a code is set. "Change the Best 9" (host) swaps and reorders the 9, synced at path `b9`. Home screen app and Safari keep separate logins. sw v13.
