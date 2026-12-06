# Local validation — The 3AM Bounty Joke

Validated on 6 December 2026 UTC, using Node.js **v24.22.1** on Linux.
The package declares Node.js **>=22.18.0**; the platform's pinned Node 22 image
was not run locally. These results describe local program behavior, not a
make.fun gate result or comedy verdict.

## Payload measurements

> At 3am my AI agent chased a bounty in a repo last updated in 2019 and asked for an API key to a Ouija board.

| Measurement | Observed result |
| --- | --- |
| Joke text, excluding LF | 108 Unicode code points / 108 UTF-8 bytes |
| Complete file, including LF | 109 Unicode code points / 109 UTF-8 bytes |
| Physical lines | One, ending in exactly one LF |
| Complete-file cap | 109 <= 140; 31 characters of margin |
| Encoding and whitespace | Strict UTF-8, ASCII text, no BOM or CR, no surrounding sentence whitespace |
| `line.txt` and `LINE.md` | Byte-identical to C1 plus one LF |
| Payload SHA-256 | `4fbfe29e49e2cf76d1e7f8f43567d0183215fa2e3e9d2bd1aa9bb58a20d7eaa5` |

Counts and the SHA-256 were printed by the validation driver, then compared
with the exact chosen sentence and both on-disk payload files.

## Commands and completed checks

The documented command was run twice as independent processes from the repository root:

```sh
node main.ts
```

Both exited **0**, produced exactly the 109 expected bytes on stdout, and had
**empty stderr**. Their stdout matched byte for byte.

The README's output-directory example was also exercised with a fresh `output/`
inside the repository:

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`output/entry.txt` matched stdout and `line.txt` byte for byte and had mode
**0644**. Two further processes wrote into separate fresh `output/run-a/` and
`output/run-b/` directories; both artifacts matched each other and stdout.

With umask **0077**, a fresh artifact still ended with mode **0644**. After
changing that artifact to mode **0600**, another run restored **0644** and
preserved its bytes. Every successful process exited 0 with empty stderr.

From working directory `/`, the absolute-path command was tested both with
`MAKEFUN_OUTPUT_DIR` unset and with it set to the existing repository output directory:

```sh
node /home/hatch/workspace/makefun/3am-bounty-joke-20261207/main.ts
```

Both executions succeeded with the expected stdout, empty stderr, and exit 0.
The file-output run also produced the identical artifact with mode 0644.

The full local driver was run as:

```sh
python3 -u /home/hatch/workspace/makefun/3am-bounty-joke-20261207-work/validate-build.py
```

The driver remains outside the entry repository. It captures actual child-process
stdout, stderr, and exit codes. For malformed-input and length-boundary checks,
it replaces only the runner's input read in memory before importing the real
`main.ts`; it leaves `line.txt` and `LINE.md` unchanged.

| Additional check | Observed result |
| --- | --- |
| Empty file, LF only, whitespace only | All rejected |
| Missing final LF, two final LFs, embedded LF | All rejected |
| CRLF, tab, NUL | All rejected |
| BOM, zero-width format character, Unicode line and paragraph separators | All rejected |
| Malformed UTF-8 | Rejected |
| Leading space, trailing space, leading nonbreaking space | All rejected |
| 140 text characters plus LF: 141 total | Rejected |
| All 18 malformed-payload cases | Exit 1, empty stdout, clear `Entry error:` on stderr |
| 139 ASCII characters plus LF: 140 total | Accepted, exact bytes, exit 0, empty stderr |
| 139 supplementary Unicode characters plus LF: 140 code points total | Accepted, proving code-point counting rather than UTF-16 units or bytes |
| Missing output directory, regular-file output path, empty output path | Each exited 1 with empty stdout and clear stderr |

An initial aggregate driver invocation reached its 20-second shell-command
timeout. A complete rerun from fresh output directories used a 60-second command
allowance and completed every check above successfully.

## Revision, repository, and provenance checks

The first full `main.ts` write was tested successfully before editing. A second
recorded edit added rejection of leading or trailing sentence whitespace; the
completed driver run tested that final revision, including those rejection cases.
The chosen payload was written directly and its wording was never revised.

The repository's `RESEARCH.md` is byte-identical to the supplied work-directory
document. Its SHA-256 is
`d45e3cf60427ab8675046cab554596f09cab8445277b581bdc499f3272b760c1`.
All three README badge lines match the exact requirements template after owner
and repository substitution, including their link query parameters. The owner
claim exactly names `4cPRiz9KCt4AzcyasNLwL8C6kvkQN2dehb6U4pp6xLer`.
Package metadata matches the requested name, ES modules, Node engine, and MIT
license, with no dependencies.

All generated output files and the entire test `output/` directory were deleted
after testing. The tracked entry consists of the runner, payloads, documentation,
license, ignore rules, package metadata, and owner claim.

Build OpenCode session: `ses_db389bf23ffexa88XdkVbtpWv0`.
Research OpenCode session: `ses_db3974f65ffeMIq2lf9tIIBNxm`.
Both full IDs were verified using the local OpenCode database in read-only mode.
The database and session logs are outside the entry repository.
