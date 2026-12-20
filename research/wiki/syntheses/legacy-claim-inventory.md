# Legacy claim inventory

Every row of `findings.tsv` is listed once. Ledger status is copied. Migration does not assign KEEP.

Provenance files, unchanged: `research-brief.md`, `findings.tsv`, `findings-log.md`.

| ID | Ledger status | Migration mark | Question |
| --- | --- | --- | --- |
| F001 | kept | LEGACY-UNVERIFIED | 1 |
| F002 | kept | LEGACY-UNVERIFIED | 1 |
| F003 | kept | LEGACY-UNVERIFIED | 1 |
| F004 | kept | LEGACY-UNVERIFIED | 1 |
| F005 | kept | LEGACY-UNVERIFIED | 1 |
| F006 | dropped | DROP | 1 |
| F007 | dropped | DROP | 1 |
| F008 | kept | LEGACY-UNVERIFIED | 2 |
| F009 | dropped | DROP | 2 |
| F010 | dropped | DROP | 2 |
| F011 | kept | LEGACY-UNVERIFIED | 2 |
| F012 | kept | LEGACY-UNVERIFIED | 3 |
| F013 | kept | LEGACY-UNVERIFIED | 3 |
| F014 | kept | LEGACY-UNVERIFIED | 3 |
| F015 | kept | LEGACY-UNVERIFIED | 3 |
| F016 | dropped | DROP | 3 |
| F017 | dropped | DROP | 3 |
| F018 | kept | LEGACY-UNVERIFIED | 3 |
| F019 | kept | LEGACY-UNVERIFIED | 4 |
| F020 | kept | LEGACY-UNVERIFIED | 4 |
| F021 | kept | LEGACY-UNVERIFIED | 4 |
| F022 | kept | LEGACY-UNVERIFIED | 4 |
| F023 | dropped | DROP | 4 |
| F024 | kept | LEGACY-UNVERIFIED | 5 |
| F025 | kept | LEGACY-UNVERIFIED | 5 |
| F026 | kept | LEGACY-UNVERIFIED | 5 |
| F027 | kept | LEGACY-UNVERIFIED | 5 |
| F028 | dropped | DROP | 5 |
| F029 | kept | LEGACY-UNVERIFIED | 6 |
| F030 | kept | LEGACY-UNVERIFIED | 6 |
| F031 | dropped | DROP | 6 |
| F032 | kept | SUPERSEDED | 7 |
| F033 | kept | LEGACY-UNVERIFIED | 7 |
| F034 | kept | LEGACY-UNVERIFIED | 7 |
| F035 | dropped | DROP | 7 |
| F036 | kept | LEGACY-UNVERIFIED | 8 |
| F037 | kept | LEGACY-UNVERIFIED | 8 |
| F038 | kept | LEGACY-UNVERIFIED | 8 |
| F039 | kept | LEGACY-UNVERIFIED | 8 |
| F040 | kept | LEGACY-UNVERIFIED | 8 |
| F041 | dropped | DROP | 8 |
| F042 | supersedes:F032 | LEGACY-UNVERIFIED replacement | 7 |
| F043 | kept | LEGACY-UNVERIFIED | 1 |
| F044 | kept | LEGACY-UNVERIFIED | 1 |
| F045 | dropped | DROP | 1 |
| F046 | kept | LEGACY-UNVERIFIED | 6 |
| F047 | kept | LEGACY-UNVERIFIED | 6 |
| F048 | kept | LEGACY-UNVERIFIED | 6 |
| F049 | dropped | DROP | 6 |
| F050 | kept | LEGACY-UNVERIFIED | 7 |
| F051 | kept | SUPERSEDED | 7 |
| F052 | kept | LEGACY-UNVERIFIED | 7 |
| F053 | supersedes:F051 | LEGACY-UNVERIFIED replacement | 7 |

Counts from the ledger file: dropped 13, kept 38, supersedes 2. Total rows 53.

Audit flags preserved: F032 mis-described the Experiment 1 denominator and is replaced by F042. F049 drops an unusable p string. F051's .09–.17 range is replaced by F053 because Beaman, Dillard, and Fern were not opened.

Local `raw/` contains no source files. Remote links above are not substitutes for a reopened original.
