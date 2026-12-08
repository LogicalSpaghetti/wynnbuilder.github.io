# Issues that can't be clearly expressed in comments elsewhere
- encoding_test duplicates all of /builder and just adding an import that jankily overrides behavior (part of a larger issue of hard to maintain duplicated html)
- type-"text/javascript" in every file is messy leaving so many errors about, at a minimum it should be reduced to one somewhere, but realistically it should be removed entirely in favor of a number of solutions like having the main url hard coded and comparing it to the current url on load.
- WynnGPS has an outdated map and none of the toggle features work (lowkey maybe just remove since map.wynncraft.com is decent now)
- Wynnfo is massively outdated and missing core information, should have WAY more
- add single source of truth for variables like versions, max level, and similar