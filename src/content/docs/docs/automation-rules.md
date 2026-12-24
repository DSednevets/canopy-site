---
title: Automation rules
description: "How to write rules that add, filter, group and sort work items, so a Canopy tree builds itself and stays up to date in Jira Cloud."
---

Rules build the tree for you. Open **Automation** to see them. They run from top to bottom:

| Rule | What it does |
|---|---|
| **Add work items by filter (JQL)** | Adds the work items a JQL query returns (up to a limit). |
| **Add work items from a board** | Adds the work items on a board. Follows later changes to the board's filter. |
| **Show children** | Adds child work items under each item, up to a depth you choose; optionally sub-tasks. |
| **Show linked work items** | Adds items linked by a link type (for example *blocks*), in either direction, up to 10 levels deep (links of links). |
| **Keep only matching (JQL)** | Removes items that don't match a query; parents can be kept for context. |
| **Group by** | Groups items by a field (status, assignee, version, …) or by a formula. Several groups stack. |
| **Sort by** | Sorts by a field or a formula, ascending or descending. |

## Preview before you apply

Edit a rule, then use **Preview** to see what would change before you **Apply**. Switch a rule off without deleting it with its **on** checkbox.

## Pause updates

**Pause automatic updates** stops the tree from being rebuilt when work items change — handy while you reorganise. **⋯ › Refresh now** still updates it once.

## What rules can read

Rules read only the projects chosen in **Settings**, as the Canopy app. Everyone still sees only the work items Jira lets them see — see [Sharing and permissions](../sharing/).
