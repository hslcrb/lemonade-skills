# README distribution boundary review · 2026-12-07

Base commit: `c6b69697a97c38ac21a9d8e75a823ed3b11a6da7`.

## Reason and correction

The root README referred readers back to the full repository's root README for an installer and ONSIL example. In this repository that instruction pointed back to the same file, while the inspected tree contains neither a repository-level installer nor the ONSIL example. Replaced the inherited referral with the actual standalone-package boundary and the existing way to run tools from this directory or a consuming project.

The existing development-history path already works through `docs/history/README.md` to `docs/history/history.md`, so no duplicate history section or link was added. Read both guides in full and checked the root README's 18 repository-relative destinations. The root has no applicable AGENTS/CONTRIBUTING file; policies inside imported source archives do not apply to this root documentation edit.

## Verification and limits

The complete root README and recursive tree were reviewed at the base commit. The change affects only this README and this record. Skill instructions, imported sources, examples inside unrelated archives, manifests, licenses and tool implementations were not edited. No source-preservation audit, tool execution, browser inspection or runtime build was newly run; this is a correction of the documentation's navigation and distribution claim.
