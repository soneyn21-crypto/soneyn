# R2 exact restoration

Task: T-20261207-008. This is an isolated local reconstruction, not a deployment.

- Pinned nyam-ops commit: `30a9075c912873b5138432104ea74e44580edaa9`.
- v7 source ZIP: `/workspace/scratch/0b998c409f11/beta_dev/today_beta_20261208/v7-official-recovery/NyamNyam_v7_1796716711-c713_Verified_Input.zip`.
- ZIP bytes: 71,367,859; SHA-256: `1df274793dd7248bb692c5561bafe6b0f7d20642c77ebb178da83dd087bf1b0f`.
- Delivery roots: `/workspace/scratch/0913dbec75df/tmp/release-r2-delivery/beta-polish-20261208/delivery` and `/workspace/scratch/0913dbec75df/tmp/release-r2-delivery/adaptive-combat-20261208/delivery`. All 24 source file Git blob hashes match.
- Output: `/workspace/scratch/0913dbec75df/work/release-20261208/base-r2/www`. Exact 196-file byte/hash match to expected-output.json.
- Latest main expected-output Git blob: `c396ab406d8a27d169a4a7c6868f45ebc9ef9143`, checked equal to pinned source after rebuilding.

## Actual build commands

The original verified ZIP's www/ files were extracted into the new base-v7 directory after ZIP SHA-256 verification. The two unchanged repository builders were then run in this order:

```bash
python /workspace/scratch/0913dbec75df/tmp/release-r2-delivery/beta-polish-20261208/delivery/build-candidate.py --base /workspace/scratch/0913dbec75df/work/release-20261208/base-v7/www --out /workspace/scratch/0913dbec75df/work/release-20261208/base-polish/www
python /workspace/scratch/0913dbec75df/tmp/release-r2-delivery/adaptive-combat-20261208/delivery/build-candidate.py --base /workspace/scratch/0913dbec75df/work/release-20261208/base-polish/www --out /workspace/scratch/0913dbec75df/work/release-20261208/base-r2/www
```

Both builders refuse existing output directories. Use fresh output paths when reproducing. Keep base-r2/www unchanged; patch a separate copy.

## Verification

See restoration-verification.json for source, result and scope; r2-actual-files.json contains all 196 file hashes. This agent did not run gameplay/browser tests, perform phone QA, or change/publish remote runtime files. Those stages belong to the independent QA and integration owners.
