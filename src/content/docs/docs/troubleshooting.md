---
title: Troubleshooting
description: Fixes for common Canopy questions — missing items, different totals, formula errors.
---

## A work item is missing from the tree

- Check that its project is among the **Projects** in **⋯ › Settings & sharing**. Rules read only those projects.
- Check the rules in **Automation**: a **Keep only matching** rule or a switched-off rule may exclude it.
- It may be hidden from this structure. Use **Show N hidden** to bring hidden rows back.
- You may not have permission to see it in Jira.

## The tree has not updated

Trees rebuild about a minute after a change in Jira. If **Pause automatic updates** is on, use **⋯ › Refresh now**.

## A rule stopped adding items

The structure may have reached its row limit (up to 5,000). A notice names the rule that was cut.

## A colleague sees a different total

Totals count only the items each person can see in Jira. See [Sharing and permissions](../sharing/).

## A row says "Restricted work item"

You can see its children but not the item itself. Its key and fields are hidden.

## A cell shows ⚠

The formula could not be computed for that row; the message says why. The rest of the tree keeps working. See the [formula reference](../formulas/).

## I can't drag, edit, create or copy

**Jira changes** must be on in **⋯ › Settings & sharing**. Someone with full control can turn it on. You also need permission in Jira to make that change.

## The macro is not available in Confluence

Ask your admin to enable Canopy for Confluence.

## Still stuck?

Contact [support](../../support/) with the structure name and what you expected to see.
