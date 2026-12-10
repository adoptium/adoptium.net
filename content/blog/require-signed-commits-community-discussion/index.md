---
title: Should Adoptium require signed commits? Join the discussion
date: "2026-12-10"
author: steelhead31
description: Adoptium is opening a community discussion on whether its repositories should require signed commits that GitHub shows as "Verified". No decision has been made, and we want to hear from contributors, maintainers, and anyone who has done this on other projects.
tags:
  - adoptium
  - security
  - supply-chain
  - community
---

Eclipse Adoptium is starting a community discussion about whether our repositories should require **signed commits** that GitHub shows as "Verified". **No decision has been made.** If we do go ahead, we are proposing to accept **either SSH or GPG signatures**, with the choice of method left to each contributor. Before we settle on anything, we want to hear from the people who would be affected: maintainers, regular contributors, occasional contributors, and anyone who has rolled out something similar on another project.

The discussion is happening in [adoptium/adoptium issue #384: Require signed commits @ Adoptium](https://github.com/adoptium/adoptium/issues/384). Please read it and add your thoughts there.

## Why are we asking?

Adoptium produces Eclipse Temurin binaries that many downstream users and enterprises rely on. That makes the integrity of our source repositories important.

Git's author and committer fields can be set to anything, so on their own they don't prove who made a commit. A verified signature ties a commit to a key registered to a GitHub account. Requiring signatures could help in these ways:

- **Impersonation:** It prevents commits that falsely claim to be from a maintainer.
- **Credential compromise:** A stolen password or access token alone would not be enough to push a commit that shows as "Verified".
- **Auditability:** It makes it easier to review the history of sensitive repositories after an incident.
- **Security posture:** Signed commits and branch protection are checked by tools such as [OpenSSF Scorecard](https://github.com/ossf/scorecard/blob/main/docs/checks.md).

This fits alongside work we have already been doing to strengthen the Temurin supply chain, such as [reproducible verification builds](https://adoptium.net/docs/reproducible-builds/) and [SLSA compliance](https://adoptium.net/docs/slsa/).

## Where are we today?

Signed commits are not mandated in Adoptium repositories today, but many, and probably most, of our committers already sign their commits and use verified GitHub accounts. In practice, this proposal would mostly formalise something that a lot of the community already does, and make it consistent across repositories.

We want to put numbers on this rather than rely on impressions, so one of our next steps is to measure how many recent commits in each repository already show as "Verified". That should also show which repositories and contributors would be most affected by a requirement.

## Which signing methods would be accepted?

Our proposal is to accept **both SSH and GPG signatures**, and to leave the choice of method to each contributor. GitHub can verify either, so a commit signed with either method shows as "Verified".

- **SSH signing:** Often the simpler option, especially if you already use an SSH key to authenticate with GitHub. Git supports it natively, so there is no extra tooling to install.
- **GPG signing:** A good fit if you already manage GPG keys, or if you want features such as key expiry and a web of trust.

We would not prescribe one method over the other. Use whichever you are most comfortable with and can look after properly. Our contributor documentation would include setup guides for both.

## What are the trade-offs?

Signed commits are not free, and we don't want to introduce a requirement that puts people off contributing. The issue lists several concerns we need to work through:

- **Contributor friction:** Setting up GPG or SSH signing is a barrier for new and occasional contributors. Accepting either method is intended to reduce this, but it does not remove it.
- **Web UI and bots:** Commits made in the GitHub web UI, squash merges, and bot commits (for example Dependabot) are signed by GitHub rather than by the contributor. We need to confirm exactly how each workflow behaves under a signing requirement.
- **Limited guarantee:** A signature shows which key made a commit. It doesn't show that the code is safe or that the author is trustworthy.
- **Key lifecycle:** Key rotation, expiry, revocation, and lost keys all add overhead.
- **Rebasing and amending:** These drop existing signatures unless the commits are re-signed.
- **Consistency across repositories:** Adoptium has many repositories, including `temurin-build`, `aqa-tests`, `ci-jenkins-pipelines`, `infrastructure`, and the website. One policy may not fit all of them.

## What options are on the table?

We are considering three options:

1. **Status quo:** No signing requirement.
2. **Require on some repositories:** Start with the most security-sensitive repositories and expand later if it works well.
3. **Require on all repositories:** One consistent policy across the whole organisation.

A requirement could be implemented with branch protection or with [rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets), which can be applied across multiple repositories.

## What we would like your input on

You don't need to answer every question. Feedback on any of them is useful:

1. What specific risk would signed commits address for Adoptium that isn't already covered by existing controls such as 2FA, branch protection, and code review?
2. Which repositories are most critical from a supply-chain perspective?
3. Which of the three options fits our contributor base best? If you favour requiring signatures on some repositories, which ones?
4. How should we handle web UI commits, squash merges, and bot accounts?
5. We propose accepting both SSH and GPG signatures, at the contributor's discretion. Is there any reason to restrict that choice?
6. Should the requirement apply to every commit in a pull request, or only to the commits that land on the protected branch?
7. What documentation and onboarding support would we need?
8. How should we handle exceptions and recovery, for example a maintainer who loses their signing key?

## What is in and out of scope?

This discussion is about **cryptographic commit signatures** verified by GitHub, and how they could be enforced through branch protection or rulesets.

The following are out of scope for now:

- Sign-off, DCO, or ECA requirements (`Signed-off-by:` trailers)
- Build provenance, artifact signing, and other attestations
- Tag signing and release artifact signing, which could be a follow-up discussion

## What happens next?

Possible next steps include:

- Gathering feedback on the issue and at a community or PMC call
- Measuring what percentage of recent commits in each repository already show as "Verified"
- Testing how web UI commits, squash and rebase merges, and bots behave with "Require signed commits" enabled in a test repository
- Drafting a contributor guide for setting up commit signing
- Piloting on one or two repositories before any wider rollout
- Recording the decision in project governance documentation

## How to get involved

- **Comment on the issue:** [adoptium/adoptium#384](https://github.com/adoptium/adoptium/issues/384)
- **Talk to us:** Join us on [Adoptium Slack](https://adoptium.net/slack) or at our community meetings.

If you have set up commit signing on a project before, we would especially like to hear what worked, what didn't, and what you would do differently.

## Further reading

- [About commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification)
- [Signing commits](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits)
- [About protected branches: Require signed commits](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-signed-commits)
- [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
