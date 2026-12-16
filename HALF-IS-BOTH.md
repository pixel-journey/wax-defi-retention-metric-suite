# A majority is not the opposite of a partial return

`bps = floor(returned * 10000 / total)`. Majority means `bps >= 5000`. Partial means some returned and some did not.

| Cohort, cutoff 75 | Returned | bps | Majority | Partial | Full |
| --- | --- | --- | --- | --- | --- |
| alice 100, bob 50 | 1 of 2 | `5000` | yes | yes | no |
| alice 100, bob 50, carol 50 | 1 of 3 | `3333` | no | yes | no |
| alice 100, bob 100 | 2 of 2 | `10000` | yes | no | yes |

Exact half is both a majority and a partial return. One return in a pair clears the line. The same one return in a triple does not: `3333` is under `5000`.

Everyone back is a majority and not a partial. "Not partial" means the cohort did not split. It does not mean the count was small.

No pool is read.
